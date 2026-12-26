# Azure labs: 24 projects and 12 extension labs
1. In Azure Cloud Shell (Bash): Manage files, Upload, choose the tar.gz file.
2. tar -xzf azure-36-labs.tar.gz && cd azure-36-labs
3. bash run.sh check
4. bash run.sh (menu), bash run.sh list, or bash run.sh 1
5. bash run.sh leftovers (anything still costing money)

Extension labs: 25 Static Web Apps, 26 MCP server, 27 Microsoft Foundry, 28 landing zone,
29 secure delivery, 30 model with MCP tool, 31 leave policy agent stand-in, 32 medallion data,
33 incident response, 34 queues and topics, 35 backup and restore, 36 AKS upgrade.
Set a budget alert first. Use `LOC=eastus2 bash run.sh 4` to change region.
Lab 25 uses SWALOC and lab 27 uses FLOC for their regions.
Nothing here has been run against a live subscription. Read a script first: bash run.sh 4 show
