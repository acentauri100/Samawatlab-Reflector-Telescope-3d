// SamawatLab Newton P1. mm. Ujung panjang menghadap pusat. Sisakan celah 0,65 mm terhadap tepi kaca, tanpa menekan lapisan cermin.
difference(){
translate([-2.5,0,0]) cube([16,16,4],center=true);
translate([0,-4.5,0]) cylinder(r=1.75,h=10,$fn=36,center=true);
translate([0,4.5,0]) cylinder(r=1.75,h=10,$fn=36,center=true);
}