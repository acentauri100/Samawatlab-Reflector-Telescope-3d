// SamawatLab Newton P1. mm. Lubang miring untuk ujung atas pipa. Tiga spacer dan dinding focuser menghubungkan cincin depan.
difference(){
translate([0,0,0]) cylinder(r=105,h=12,$fn=160,center=true);
translate([0,0,0]) cylinder(r=84,h=20,$fn=160,center=true);
translate([76.36640175863565,-56.50816474137742,0]) rotate([0,2.866254832272865,-117.24999999999999]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([76.36640175863565,56.50816474137742,0]) rotate([0,2.866254832272865,117.24999999999999]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([56.50816474137743,76.36640175863565,0]) rotate([0,2.866254832272865,-27.249999999999986]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-56.508164741377406,76.36640175863565,0]) rotate([0,2.866254832272865,-152.75]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-76.36640175863565,56.50816474137742,0]) rotate([0,2.866254832272865,62.75]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-76.36640175863566,-56.508164741377406,0]) rotate([0,2.866254832272865,-62.750000000000014]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-56.50816474137746,-76.36640175863562,0]) rotate([0,2.866254832272865,152.75]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([56.50816474137743,-76.36640175863565,0]) rotate([0,2.866254832272865,27.24999999999999]) translate([0,0,0]) cylinder(r=2.9,h=24,$fn=36,center=true);
translate([-10,-95,0]) cylinder(r=2.8,h=20,$fn=36,center=true);
translate([10,-95,0]) cylinder(r=2.8,h=20,$fn=36,center=true);
translate([5.8170722959499274e-15,95,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([-95,1.1634144591899855e-14,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([-1.745121688784978e-14,-95,0]) cylinder(r=2.3,h=30,$fn=36,center=true);
translate([95,-16,0]) cylinder(r=2.3,h=22,$fn=36,center=true);
translate([95,16,0]) cylinder(r=2.3,h=22,$fn=36,center=true);
}