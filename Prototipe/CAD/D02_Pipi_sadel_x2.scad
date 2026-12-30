// SamawatLab Newton P1. mm. Pusat poros Ø10,5 pada 36 mm dari atas. Pasang satu di tiap sisi sadel.
difference(){
translate([0,-34.5,0]) cube([160,141,12],center=true);
translate([0,0,0]) cylinder(r=5.25,h=20,$fn=64,center=true);
}