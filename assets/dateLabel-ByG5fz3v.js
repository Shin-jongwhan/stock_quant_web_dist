const e=["일","월","화","수","목","금","토"];function r(n){if(!n)return"—";const t=new Date(n+"T00:00:00");return Number.isNaN(t.getTime())?n:`${n} (${e[t.getDay()]})`}export{r as f};
