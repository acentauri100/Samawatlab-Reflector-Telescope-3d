// SamawatLab Newton P1. mm. Pilot Ø3,3 dari atas. Tap M4 dan uji tarikan. Pusat alas miring berada pada X -7,05 mm. Tambahkan pengaman sekunder independen.
difference(){
union(){
difference(){
translate([-7.053300858899106,0,12]) cylinder(r=10,h=66,$fn=64,center=true);
translate([0,0,10.606601717798213]) rotate([0,-45,0]) translate([0,0,-60]) cube([140,140,120],center=true);
}
translate([0,0,45.5]) cylinder(r=14.5,h=9,$fn=96,center=true);
}
translate([0,0,43]) cylinder(r=1.65,h=20,$fn=36,center=true);
}