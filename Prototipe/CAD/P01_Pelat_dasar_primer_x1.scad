// SamawatLab Newton P1. mm. Menghubungkan pangkal delapan pipa, profil dan tiga penyetel primer. Sisi dalam menghadap cermin.
difference(){
translate([0,0,0]) cylinder(r=105,h=12,$fn=160,center=true);
translate([0,0,0]) cylinder(r=31.5,h=18,$fn=96,center=true);
translate([90.35036904803958,-29.35661446562,0]) rotate([0,2.866254832272865,-117.24999999999999]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([90.35036904803958,29.35661446562,0]) rotate([0,2.866254832272865,117.24999999999999]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([29.35661446562001,90.35036904803958,0]) rotate([0,2.866254832272865,-27.249999999999986]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-29.356614465619998,90.3503690480396,0]) rotate([0,2.866254832272865,-152.75]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-90.35036904803958,29.356614465620012,0]) rotate([0,2.866254832272865,62.75]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-90.3503690480396,-29.35661446561999,0]) rotate([0,2.866254832272865,-62.750000000000014]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-29.35661446562002,-90.35036904803958,0]) rotate([0,2.866254832272865,152.75]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([29.356614465619987,-90.3503690480396,0]) rotate([0,2.866254832272865,27.24999999999999]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-10,-95,0]) cylinder(r=2.8,h=20,$fn=36,center=true);
translate([10,-95,0]) cylinder(r=2.8,h=20,$fn=36,center=true);
translate([27.000000000000007,46.76537180435968,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([-54,6.6130927153957075e-15,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([27.000000000000007,-46.76537180435968,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([38.97114317029974,22.499999999999996,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([2.7554552980815448e-15,45,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([-38.97114317029974,22.499999999999996,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([-38.97114317029974,-22.500000000000004,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([-8.266365894244634e-15,-45,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([38.971143170299726,-22.50000000000002,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
}