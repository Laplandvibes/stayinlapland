#!/bin/bash
# aja.sh <osa> <osoite>: yksi osa mittauksesta. kuvat-1..3 jakavat sivut kolmeen osaan.
case "$1" in
  toiminnot) node toiminnot.mjs "$2" toiminnot ;;
  navi) node navi.mjs "$2" navi ;;
  katkot) node katkot.mjs "$2" ;;
  kuvat-*) node -e 'const f=require("fs"),s=JSON.parse(f.readFileSync("sivut.json","utf8")),i=+process.argv[1]-1;s.sivut=s.sivut.filter((_,n)=>n%3===i);f.writeFileSync("kuvat.json",JSON.stringify(s))' "${1#kuvat-}"; RINNAN=4 node kuvaa.mjs "$2" kuvat ;;
esac
