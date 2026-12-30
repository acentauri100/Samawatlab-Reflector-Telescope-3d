// SamawatLab Newton P1. mm. Alternatif focuser beli. Tabung geser dikunci dengan M4 nilon. Tap pilot Ø3,3 pada leher. Periksa gesekan sebelum memasang okuler.
difference(){
union(){
translate([0,0,3]) cube([68,74,6],center=true);
translate([0,0,13.5]) cylinder(r=25,h=27,$fn=96,center=true);
}
translate([0,0,0]) cylinder(r=20.225,h=90,$fn=96,center=true);
translate([-26,-27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([-26,27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([26,-27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([26,27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([0,22,20]) rotate([90,0,0]) translate([0,0,0]) cylinder(r=1.65,h=18,$fn=36,center=true);
}