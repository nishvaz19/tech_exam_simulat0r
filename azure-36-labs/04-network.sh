# --- Build
az group create -n rg-p04 -l $LOC
az network vnet create -g rg-p04 -n vnet --address-prefixes 10.10.0.0/16
az network nsg create -g rg-p04 -n nsg-data
for a in asg-app asg-data; do az network asg create -g rg-p04 -n $a; done
az network vnet subnet create -g rg-p04 --vnet-name vnet -n app --address-prefixes 10.10.2.0/24
az network vnet subnet create -g rg-p04 --vnet-name vnet -n data --address-prefixes 10.10.3.0/24 --nsg nsg-data
az network nsg rule create -g rg-p04 --nsg-name nsg-data -n allow-app-db --priority 100 \
  --access Allow --protocol Tcp --direction Inbound \
  --source-asgs asg-app --destination-asgs asg-data --destination-port-ranges 5432
az network nsg rule create -g rg-p04 --nsg-name nsg-data -n deny-rest --priority 200 \
  --access Deny --protocol '*' --direction Inbound \
  --source-address-prefixes VirtualNetwork --destination-port-ranges '*'
# Find a VM size your trial may use. If the list is empty, try another LOC.
az vm list-skus -l $LOC --resource-type virtualMachines --size Standard_B \
  --query "[?length(restrictions)==\`0\`].name" -o tsv
export SIZE=Standard_B2ats_v2   # replace with a name from the list
for t in app data; do
  az vm create -g rg-p04 -n vm-$t --image Ubuntu2404 --size $SIZE --vnet-name vnet --subnet $t \
    --asgs asg-$t --public-ip-address "" --nsg "" --admin-username azureuser --generate-ssh-keys
done
APPIP=$(az vm list-ip-addresses -g rg-p04 -n vm-app --query "[0].virtualMachine.network.privateIpAddresses[0]" -o tsv)
DBIP=$(az vm list-ip-addresses -g rg-p04 -n vm-data --query "[0].virtualMachine.network.privateIpAddresses[0]" -o tsv)
# --- Test: first says Allow, second says Deny
for port in 5432 22; do
  az network watcher test-ip-flow -g rg-p04 --vm vm-data --direction Inbound --protocol TCP \
    --local $DBIP:$port --remote $APPIP:50000
done
# --- Clean up (today: these VMs and disks cost money)
az group delete -n rg-p04 --yes --no-wait
