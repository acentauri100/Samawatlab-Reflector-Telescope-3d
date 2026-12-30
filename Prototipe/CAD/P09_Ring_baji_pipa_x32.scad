// SamawatLab Newton P1. mm. Empat per pipa. Permukaan datar ke pelat, permukaan miring ke pipa atau kepala baut. Lubang Ø5,8 segaris sumbu pipa.
difference(){
translate([0,0,5]) cylinder(r=7.5,h=10,$fn=64,center=true);
translate([0,0,3.5]) rotate([0,2.866254832272865,0]) translate([0,0,10]) cube([40,40,20],center=true);
translate([0,0,0]) rotate([0,2.866254832272865,0]) translate([0,0,0]) cylinder(r=2.9,h=30,$fn=36,center=true);
}