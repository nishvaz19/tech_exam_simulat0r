# --- Build (two 2 vCPU machines use the whole trial quota: delete other VMs first)
az group create -n rg-p19 -l $LOC
export SIZE="${SIZE:-Standard_B2ats_v2}"
az network nsg create -g rg-p19 -n nsg-web
az network nsg rule create -g rg-p19 --nsg-name nsg-web -n http --priority 100 --access Allow \
  --protocol Tcp --direction Inbound --source-address-prefixes Internet --destination-port-ranges 80
# Python is already on the image, so the servers need no downloads.
cat > web.yml <<'YML'
#cloud-config
runcmd:
  - mkdir -p /var/www
  - hostname > /var/www/index.html
  - printf '[Service]\nExecStart=/usr/bin/python3 -m http.server 80 --directory /var/www\nRestart=always\n[Install]\nWantedBy=multi-user.target\n' > /etc/systemd/system/web.service
  - systemctl enable --now web
YML
az vmss create -g rg-p19 -n web --image Ubuntu2404 --vm-sku $SIZE --instance-count 2 \
  --orchestration-mode Uniform --upgrade-policy-mode Automatic --custom-data web.yml \
  --lb web-lb --backend-pool-name web-pool --public-ip-address web-ip --nsg nsg-web \
  --admin-username azureuser --generate-ssh-keys
az network lb probe create -g rg-p19 --lb-name web-lb -n http --protocol Http --port 80 --path /
FE=$(az network lb frontend-ip list -g rg-p19 --lb-name web-lb --query "[0].name" -o tsv)
az network lb rule create -g rg-p19 --lb-name web-lb -n web --protocol Tcp --frontend-port 80 \
  --backend-port 80 --frontend-ip-name $FE --backend-pool-name web-pool --probe-name http
az monitor autoscale create -g rg-p19 --resource web \
  --resource-type Microsoft.Compute/virtualMachineScaleSets -n web-scale --min-count 1 --max-count 2 --count 2
az monitor autoscale rule create -g rg-p19 --autoscale-name web-scale \
  --condition "Percentage CPU > 70 avg 5m" --scale out 1
az monitor autoscale rule create -g rg-p19 --autoscale-name web-scale \
  --condition "Percentage CPU < 25 avg 10m" --scale in 1
IP=$(az network public-ip show -g rg-p19 -n web-ip --query ipAddress -o tsv)
sleep 120
# --- Test: machine names answer; stop one machine and the site still answers
for i in 1 2 3 4 5 6; do curl -s --max-time 5 http://$IP; done
ONE=$(az vmss list-instances -g rg-p19 -n web --query "[0].instanceId" -o tsv)
az vmss deallocate -g rg-p19 -n web --instance-ids $ONE
sleep 30
curl -s --max-time 5 http://$IP
# --- Clean up (today)
az group delete -n rg-p19 --yes --no-wait
