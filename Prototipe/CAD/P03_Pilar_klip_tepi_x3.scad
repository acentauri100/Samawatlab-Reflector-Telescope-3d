// SamawatLab Newton P1. mm. Tepi dalam berjarak 1 mm dari kaca. Tambahkan bantalan lateral tipis sesuai hasil ukur. Dua lubang Ø3,5 berjarak 9 mm.
difference(){
translate([0,0,0]) cube([11,16,26.525],center=true);
translate([0,-4.5,0]) cylinder(r=1.75,h=30.525,$fn=36,center=true);
translate([0,4.5,0]) cylinder(r=1.75,h=30.525,$fn=36,center=true);
}