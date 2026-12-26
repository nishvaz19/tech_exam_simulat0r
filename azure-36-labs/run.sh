#!/usr/bin/env bash
# Lab runner for Azure Cloud Shell (Bash).
#   bash run.sh                 menu
#   bash run.sh list            show all labs
#   bash run.sh check           tools, files, syntax and sign-in check; creates nothing
#   bash run.sh 4               build, test, then offer clean up
#   bash run.sh 4 build|test|clean|show
#   bash run.sh leftovers       show lab resource groups that still exist
cd "$(dirname "$(readlink -f "$0")")" || exit 1
HERE=$PWD
STATE="$HOME/.labstate"; mkdir -p "$STATE"; chmod 700 "$STATE"

say(){ printf '\n\033[1m%s\033[0m\n' "$*"; }
ask(){ local a; [ "${ASSUME_YES:-}" = 1 ] && return 0; read -r -p "$1 [y/N] " a; [[ $a == [yY]* ]]; }
usage(){ sed -n '2,8p' run.sh | sed 's/^# \{0,1\}//'; }
list(){
  local f n
  for f in [0-3][0-9]-*.sh; do
    n=${f%%-*}; [ "$n" = 00 ] && continue
    echo "  $((10#$n))  ${f%.sh}$([ -f "$STATE/$n.env" ] && echo '   (may still be running)')"
  done
  echo "  Labs 1 to 24 are the projects. Labs 25 to 36 are the extension labs."
}
need(){ # tools one lab needs
  case $1 in
    06|14|26) echo "func";;
    30) echo "func jq curl python3";;
    36) echo "kubectl jq";;
    07|12|23|31|32|34) echo "python3";;
    21) echo "kubectl";;
    25) echo "npx";;
    03|27) echo "jq curl";;
  esac
}
check(){
  local bad=0 f t
  for f in [0-3][0-9]-*.sh run.sh; do bash -n "$f" || bad=1; done
  [ $bad = 0 ] && echo "Scripts parse."
  for t in az jq curl python3 func kubectl npx; do
    if command -v "$t" >/dev/null; then echo "  ok      $t"; else echo "  MISSING $t"; fi
  done
  for f in p03-repo p06-func p07-orders.py p12-invoices.py p14-func p22-adf p23-turbines.py p25-swa p26-mcp p29-delivery p31-leave.py p32-data p32-medallion.py p34-messages.py; do
    [ -e "$f" ] || { echo "  MISSING file $f: extract the whole package again"; bad=1; }
  done
  if command -v az >/dev/null && az account show --query "{subscription:name,state:state}" -o table; then
    echo "Signed in. Set a budget alert in Cost Management before lab 1."
  else
    echo "Not signed in. In your own terminal run: az login"; bad=1
  fi
  return $bad
}
section(){ # file, build|test|clean
  awk -v want="$2" '/^# --- Build/{s="build"} /^# --- Test/{s="test"} /^# --- Clean up/{s="clean"} s==want' "$1"
}
run_section(){ # number, part, file
  local n=$1 part=$2 file=$3 tmp errors=0
  tmp=$(mktemp); section "$file" "$part" > "$tmp"
  say "Lab $((10#$n)): $part"
  [ -f "$STATE/$n.env" ] && source "$STATE/$n.env"
  # labs 7, 12 and 23 install packages here; reuse them in a later session
  [ -f "$HOME/labenv/bin/activate" ] && source "$HOME/labenv/bin/activate"
  local before; before=" $(compgen -v | tr '\n' ' ') "
  trap 'errors=$((errors+1))' ERR
  source "$tmp"
  trap - ERR
  # keep new upper case variables so test and clean work in a later session
  local v
  for v in $(compgen -v); do
    if [[ $v =~ ^[A-Z][A-Z0-9_]*$ && $before != *" $v "* && $v != BASH* && ! $v =~ ^(PS[0-9]|VIRTUAL) ]]; then
      printf 'export %s=%q\n' "$v" "${!v}" >> "$STATE/$n.env"
    fi
  done
  [ -f "$STATE/$n.env" ] && chmod 600 "$STATE/$n.env"
  rm -f "$tmp"; cd "$HERE" || exit 1
  say "$part finished. Commands that returned an error: $errors"
  [ "$part" = test ] && [[ $n == 01 || $n == 15 || $n == 28 ]] && echo "In this lab, refused commands are the expected result."
  return 0
}
run_lab(){ # number, part
  local n file part=${2:-all} t
  n=$(printf '%02d' "$((10#$1))")
  [ "$n" != 00 ] || { echo "Choose a lab from 1 to 36."; return 1; }
  file=$(ls "$n"-*.sh 2>/dev/null | head -1)
  [ -n "$file" ] || { echo "No lab $1. Try: bash run.sh list"; return 1; }
  [[ $part =~ ^(all|build|test|clean|show)$ ]] || { echo "Use build, test, clean or show."; return 1; }
  [ "$part" = show ] && { cat "$file"; return 0; }
  command -v az >/dev/null || { echo "az not found. Run this in Azure Cloud Shell."; return 1; }
  az account show -o none || { echo "Sign in first: az login"; return 1; }
  if [[ $part == all || $part == build ]]; then
    for t in $(need "$n"); do
      command -v "$t" >/dev/null || { echo "This lab needs $t. Use Azure Cloud Shell, Bash."; return 1; }
    done
  fi
  source ./00-setup.sh
  if [ "$n" = 03 ] && [[ $part == all || $part == build ]] && [ -z "${REPO:-}" ]; then
    read -r -p "Your public GitHub repository (owner/name): " REPO; export REPO
    [ -n "$REPO" ] || { echo "A repository is required."; return 1; }
  fi
  if [[ $part == all || $part == build ]]; then
    echo "$file creates real resources in: $(az account show --query name -o tsv)"
    ask "Build now?" || return 0
    rm -f "$STATE/$n.env"
    run_section "$n" build "$file"
    touch "$STATE/$n.env"; chmod 600 "$STATE/$n.env"
  fi
  if [[ $part == all || $part == test ]]; then
    [ "$n" = 01 ] && echo "Policy can take 15 minutes to apply."
    [ "$n" = 03 ] && echo "First push the p03-repo folder to your repository and wait for the workflow."
    if [ "$part" = test ] || ask "Ready to test?"; then run_section "$n" test "$file"; fi
  fi
  if [[ $part == all || $part == clean ]]; then
    if [ "$part" = clean ] || ask "Clean up now? Leaving resources running costs money."; then
      run_section "$n" clean "$file"; rm -f "$STATE/$n.env"
    else
      say "Still running. Later: bash run.sh $((10#$n)) clean"
    fi
  fi
}

case "${1:-}" in
  "") usage; say "Labs"; list; read -r -p "Lab number (Enter to quit): " pick || exit 0
      [ -z "$pick" ] && exit 0; [[ $pick =~ ^[0-9]+$ ]] || { echo "A number, please."; exit 1; }
      run_lab "$pick";;
  help|-h|--help) usage;;
  list) list;;
  check) check;;
  leftovers) az group list --query "[?starts_with(name,'rg-p')].name" -o tsv;;
  *) [[ $1 =~ ^[0-9]+$ ]] || { echo "Unknown option: $1"; usage; exit 1; }
     run_lab "$1" "${2:-all}";;
esac
