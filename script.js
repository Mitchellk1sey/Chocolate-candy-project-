let chocs = [
  {
    chocName: "Plain Milk",
    description: "Smooth milk chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "plain_milk.jpg"
  },
  {
    chocName: "Plain Dark",
    description: "Dark chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "plain_dark.jpg"
  },
  {
    chocName: "Bailey's Cup",
    description: "Dark chocolate with Bailey's Cream Filling",
    calories: 100,
    ingredients: "Cocoa butter, Milk, Cream, baileys",
    img: "baileys_cup.jpg"
  },
  {
    chocName: "Cappuccino Cup",
    description: "Dark chocolatewith Cappuccino style cream filling",
    calories: 120,
    ingredients: "Cocoa butter, Milk, Cream, Cappuccino fondant",
    img: "cappuccino_cup.jpg"
  },
  {
    chocName: "Nutter Butter",
    description: "Dark chocolate with peanut butter",
    calories: 190,
    ingredients: "Cocoa butter, Milk, Cream, peanut butter",
    img: "nutter_butter.jpg"
  },
  {
    chocName: "Orange Fondant",
    description: "Dark chocolate folded with orange fondant",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, orange peel, orange fondant",
    img: "orange_fondant.jpg"
  },
  {
    chocName: "Pistachio Cup",
    description: "Dark chocolate with nuggets of pistachio",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, chunks of pistachio nut",
    img: "pistachio_diamond.jpg"
  },
  {
    chocName: "Rum Barrel",
    description: "Dark chocolate with a decadent rum filling",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, rum paste and rum flavourings",
    img: "rum_barrel.jpg"
  },
  {
    chocName: "Toffee Crunch",
    description: "Dark chocolate with brittle toffee candy",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, toffee",
    img: "toffee_crunch.jpg"
  },
  {
    chocName: "Plain Supreme",
    description: "Dark chocolate with slivers of milk chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "plain_hybrid.jpg"
  }
];

$(function(){
  for(let i=0;i<chocs.length;i++){
    let c = chocs[i];
    let card = $("<div class='card'></div>");
    card.append("<div>"+c.chocName+"</div>");
    card.append("<img src='"+c.img+"'>");
    let extra = $("<div class='hide x'></div>");
    extra.append("<div>calories: "+c.calories+"</div>");
    extra.append("<div>"+c.description+"</div>");
    extra.append("<div>"+c.ingredients+"</div>");
    card.append(extra);
    $(".box").append(card);
  }

  $(".toggle").click(function(){
    $(".x").toggleClass("hide");
  });

  $(".pick").click(function(){
    $(".card").removeClass("yellow");
    let r = Math.floor(Math.random()*10);
    $(".card").eq(r).addClass("yellow");
    let code = Math.floor(Math.random()*50)+1;
    alert("card "+(r+1)+" code: "+code);
  });
});
