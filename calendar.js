/* TaskFlow - calendar navigation */
/* calendar */
function calGo(d){cal.m+=d;if(cal.m<0){cal.m=11;cal.y--}if(cal.m>11){cal.m=0;cal.y++}render()}
function calToday(){var n=new Date();cal={y:n.getFullYear(),m:n.getMonth()};render()}
