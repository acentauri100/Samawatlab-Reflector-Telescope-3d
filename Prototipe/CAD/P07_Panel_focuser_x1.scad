// SamawatLab Newton P1. mm. Pusat lubang 40 mm dari sisi bawah. Pola M4 52 × 54 mm. Empat pilot Ø3,3 di ujung untuk tap M4, kedalaman 13 mm.
difference(){
translate([0,10,0]) cube([70,100,10],center=true);
translate([0,0,0]) cylinder(r=22,h=20,$fn=96,center=true);
translate([-26,-27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([-26,27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([26,-27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([26,27,0]) cylinder(r=2.25,h=20,$fn=36,center=true);
translate([-16,-34,0]) rotate([90,0,0]) translate([0,0,0]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([-16,54,0]) rotate([90,0,0]) translate([0,0,0]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([16,-34,0]) rotate([90,0,0]) translate([0,0,0]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([16,54,0]) rotate([90,0,0]) translate([0,0,0]) cylinder(r=1.65,h=14,$fn=36,center=true);
}