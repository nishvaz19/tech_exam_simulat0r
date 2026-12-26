# --- Build (a cluster one minor version behind; clean up lab 21 first, the upgrade needs a spare node)
VERS=$(az aks get-versions -l $LOC -o json | jq -r '[.values[]
  | select(.isPreview != true and ((.capabilities.supportPlan // []) | index("KubernetesOfficial")))
  | .patchVersions | keys | sort_by(split(".") | map(tonumber)) | last]
  | sort_by(split(".") | map(tonumber)) | .[-2:] | join(" ")')
export OLD=${VERS% *} NEW=${VERS#* }
echo "Build on $OLD, upgrade to $NEW"
export NODE="${NODE:-Standard_B2s_v2}"
az group create -n rg-p36 -l $LOC
az aks create -g rg-p36 -n aks --tier free --node-count 1 --node-vm-size $NODE --kubernetes-version $OLD --generate-ssh-keys
az aks get-credentials -g rg-p36 -n aks --overwrite-existing
kubectl create deployment web --image mcr.microsoft.com/azuredocs/aks-helloworld:v1 --replicas 2
kubectl set resources deployment web --requests cpu=50m,memory=64Mi
kubectl create poddisruptionbudget web --selector app=web --min-available 1
# --- Test: upgrade, then check the node version and that both copies are ready
az aks upgrade -g rg-p36 -n aks --kubernetes-version $NEW --yes
kubectl get nodes
kubectl get deployment web
# --- Clean up (today: the node costs money every hour)
az group delete -n rg-p36 --yes --no-wait
