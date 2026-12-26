# --- Build (pick a 2 vCPU size with 4 GB or more; delete other VMs first)
az group create -n rg-p21 -l $LOC
export NODE="${NODE:-Standard_B2s_v2}"
az aks create -g rg-p21 -n aks --tier free --node-count 1 --node-vm-size $NODE --generate-ssh-keys
az aks get-credentials -g rg-p21 -n aks --overwrite-existing
kubectl create deployment web --image mcr.microsoft.com/azuredocs/aks-helloworld:v1 --replicas 2
kubectl set resources deployment web --requests cpu=50m,memory=64Mi
kubectl expose deployment web --type LoadBalancer --port 80
kubectl autoscale deployment web --min 2 --max 5 --cpu-percent 60
# --- Test: wait for EXTERNAL-IP, delete the pods, watch new ones replace them
sleep 90
kubectl get service web
kubectl delete pod -l app=web
kubectl get pods
# --- Clean up (today: the node costs money every hour)
az group delete -n rg-p21 --yes --no-wait
