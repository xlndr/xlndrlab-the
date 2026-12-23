/* xlndr lab · comptage niveau 1 de cette app : totaux par semaine sur le téléphone (rien ne part tant que envoi_auto_n1 est faux).
 * data-map = {"#selecteur":"cle"} compte un clic ; "input:#sel" compte une saisie (au plus 1 par rafale). */
(function(){'use strict';var S=document.currentScript,M={};try{M=JSON.parse(S.dataset.map||'{}')}catch(e){}
function c(k){try{window.XlndrLabo&&XlndrLabo.compter(k)}catch(e){}}
c('ouvertures');var t={};
Object.keys(M).forEach(function(s){if(s.indexOf('input:')===0){var q=s.slice(6);document.addEventListener('input',function(e){if(e.target.matches&&e.target.matches(q)){clearTimeout(t[s]);t[s]=setTimeout(function(){c(M[s])},1500)}},true)}});
document.addEventListener('click',function(e){Object.keys(M).forEach(function(s){if(s.indexOf('input:')!==0&&e.target.closest&&e.target.closest(s))c(M[s])})},true)})();
