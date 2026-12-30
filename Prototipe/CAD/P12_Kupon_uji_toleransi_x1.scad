// SamawatLab Newton P1. mm. Uji Ø3,5 / 4,6 / 5,8 serta pasangan focuser 32,2 dan 40,45 mm. Periksa dimensi X serta Y dan kompensasi lubang di slicer.
difference(){
translate([0,0,0]) cube([92,50,6],center=true);
translate([-22,0,0]) cylinder(r=20.225,h=12,$fn=96,center=true);
translate([24,5,0]) cylinder(r=16.1,h=12,$fn=96,center=true);
translate([11,-18,0]) cylinder(r=1.75,h=12,$fn=36,center=true);
translate([23,-18,0]) cylinder(r=2.3,h=12,$fn=36,center=true);
translate([35,-18,0]) cylinder(r=2.9,h=12,$fn=36,center=true);
}