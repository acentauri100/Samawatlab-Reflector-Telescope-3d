// SamawatLab Newton P1. mm. Empat bilah 1,8 mm dan hub Ø30 menyatu. Lubang tarik Ø4,6 dan tiga pilot M3 Ø2,5 pada radius 10 mm. Tap ulir setelah cetak.
difference(){
union(){
difference(){
translate([0,0,0]) cylinder(r=105,h=12,$fn=160,center=true);
translate([0,0,0]) cylinder(r=84,h=22,$fn=160,center=true);
}
translate([0,0,0]) rotate([0,0,30]) translate([0,0,0]) cube([176,1.8,12],center=true);
translate([0,0,0]) rotate([0,0,120]) translate([0,0,0]) cube([176,1.8,12],center=true);
translate([0,0,0]) cylinder(r=15,h=12,$fn=96,center=true);
}
translate([0,0,0]) cylinder(r=2.3,h=18,$fn=36,center=true);
translate([5.000000000000001,8.660254037844386,0]) cylinder(r=1.25,h=30,$fn=36,center=true);
translate([-10,1.2246467991473533e-15,0]) cylinder(r=1.25,h=30,$fn=36,center=true);
translate([5.000000000000001,-8.660254037844386,0]) cylinder(r=1.25,h=30,$fn=36,center=true);
translate([5.8170722959499274e-15,95,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([-95,1.1634144591899855e-14,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([-1.745121688784978e-14,-95,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([95,-16,0]) cylinder(r=2.3,h=22,$fn=36,center=true);
translate([95,16,0]) cylinder(r=2.3,h=22,$fn=36,center=true);
}