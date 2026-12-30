// SamawatLab Newton P1. mm. Sisi rata di Y −83 mm menghadap profil. Pasang bantalan pada radius 30 mm, sudut 0°, 120°, 240°. Baut kolimasi pada 60°, 180°, 300°.
difference(){
translate([0,0,0]) cylinder(r=88,h=9,$fn=160,center=true);
translate([0,-93,0]) cube([190,20,20],center=true);
translate([0,0,0]) cylinder(r=16.5,h=18,$fn=96,center=true);
translate([27.000000000000007,46.76537180435968,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([-54,6.6130927153957075e-15,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([27.000000000000007,-46.76537180435968,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([0,0,0]) rotate([0,0,0]) translate([81.5,-4.5,0]) cylinder(r=1.75,h=20,$fn=36,center=true);
translate([0,0,0]) rotate([0,0,0]) translate([81.5,4.5,0]) cylinder(r=1.75,h=20,$fn=36,center=true);
translate([0,0,0]) rotate([0,0,120]) translate([81.5,-4.5,0]) cylinder(r=1.75,h=20,$fn=36,center=true);
translate([0,0,0]) rotate([0,0,120]) translate([81.5,4.5,0]) cylinder(r=1.75,h=20,$fn=36,center=true);
translate([0,0,0]) rotate([0,0,240]) translate([81.5,-4.5,0]) cylinder(r=1.75,h=20,$fn=36,center=true);
translate([0,0,0]) rotate([0,0,240]) translate([81.5,4.5,0]) cylinder(r=1.75,h=20,$fn=36,center=true);
translate([57,0,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([-28.499999999999986,49.363448015713004,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
translate([-28.500000000000025,-49.36344801571299,0]) cylinder(r=11.625,h=30,$fn=64,center=true);
}