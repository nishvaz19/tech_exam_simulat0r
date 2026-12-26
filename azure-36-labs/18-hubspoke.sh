# --- Build (one small VM only, to stay inside the 4 vCPU trial quota)
az group create -n rg-p18 -l $LOC
i=0
for n in hub spoke1 spoke2; do
  az network vnet create -g rg-p18 -n $n --address-prefixes 10.3$i.0.0/16 \
    --subnet-name main --subnet-prefixes 10.3$i.1.0/24
  i=$((i+1))
done
for s in spoke1 spoke2; do
  az network vnet peering create -g rg-p18 -n hub-$s --vnet-name hub --remote-vnet $s --allow-vnet-access
  az network vnet peering create -g rg-p18 -n $s-hub --vnet-name $s --remote-vnet hub --allow-vnet-access
done
export SIZE="${SIZE:-Standard_B2ats_v2}"
az vm create -g rg-p18 -n vm1 --image Ubuntu2404 --size $SIZE --vnet-name spoke1 --subnet main \
  --public-ip-address "" --admin-username azureuser --generate-ssh-keys
SRC=$(az vm list-ip-addresses -g rg-p18 -n vm1 --query "[0].virtualMachine.network.privateIpAddresses[0]" -o tsv)
# --- Test: next hop to spoke2 is None, because peering is not transitive
az network watcher show-next-hop -g rg-p18 --vm vm1 --source-ip $SRC --dest-ip 10.32.1.4
# Now peer the spokes directly. The next hop becomes VNetPeering.
az network vnet peering create -g rg-p18 -n s1-s2 --vnet-name spoke1 --remote-vnet spoke2 --allow-vnet-access
az network vnet peering create -g rg-p18 -n s2-s1 --vnet-name spoke2 --remote-vnet spoke1 --allow-vnet-access
sleep 60
az network watcher show-next-hop -g rg-p18 --vm vm1 --source-ip $SRC --dest-ip 10.32.1.4
# --- Clean up
az group delete -n rg-p18 --yes --no-wait
