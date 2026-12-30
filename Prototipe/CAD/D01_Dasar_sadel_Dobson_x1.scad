// SamawatLab Newton P1. mm. Empat baut ke T-nut profil. Titik pusat x ±10 dan z ±55. Pasang pipi D02 dengan siku logam.
difference(){
translate([0,0,0]) cube([254,160,12],center=true);
translate([-10,-55,0]) cylinder(r=2.8,h=18,$fn=36,center=true);
translate([-10,55,0]) cylinder(r=2.8,h=18,$fn=36,center=true);
translate([10,-55,0]) cylinder(r=2.8,h=18,$fn=36,center=true);
translate([10,55,0]) cylinder(r=2.8,h=18,$fn=36,center=true);
}