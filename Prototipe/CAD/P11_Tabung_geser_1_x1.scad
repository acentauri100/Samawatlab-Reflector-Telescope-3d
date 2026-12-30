// SamawatLab Newton P1. mm. Bibir Ø48 × 8. Gunakan sekrup nilon M4 pada pilot radial Ø3,3. Langkah simulasi ±8 mm. Balik agar bibir menumpu alas saat dicetak.
difference(){
union(){
translate([0,0,-26.5]) cylinder(r=20,h=53,$fn=96,center=true);
translate([0,0,-4]) cylinder(r=24,h=8,$fn=96,center=true);
}
translate([0,0,0]) cylinder(r=16.1,h=114,$fn=96,center=true);
translate([0,20,-4]) rotate([90,0,0]) translate([0,0,0]) cylinder(r=1.65,h=18,$fn=36,center=true);
}