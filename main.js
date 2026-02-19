let cards = document.getElementById('cards')

class foods {
    constructor(id, img, ad, qiymet){
        this.id = id
        this.img = img 
        this.ad = ad 
        this.qiymet = qiymet   
    }
    showFoods(){
        return `
            <div class="menu-card">
                <div class="card-image"><img src="img/${this.img}" alt=""></div>
                <div class="card-content">
                    <h3>${this.ad}</h3>
                    <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque</p>
                    <div class="card-footer">
                        <span>$${this.qiymet}</span>
                        <button class="cart">🛒</button>
                    </div>
                </div>
            </div>
        `
    }
}

let foodsMenu = [
    new foods (1, '3.png', 'Delicious Pizza', 20 ),
    new foods (2, '4.png', 'Delicious Burger', 15 ),
    new foods (3, '5.png', 'Delicious Pizza', 17 ),
    new foods (4, '6.png', 'Delicious Pasta', 18 ),
    new foods (5, '7.png', 'French Fries', 10 ),
    new foods (6, '8.png', 'Delicious Pizza', 15 ),
    new foods (7, '9.png', 'Tasty Burger', 12 ),
    new foods (8, '10.png', 'Tasty Burger', 14 ),
    new foods (9, '11.png', 'Delicious Pasta', 10 )
]

for (let i = 0; i <foodsMenu.length; i++) {
  cards.innerHTML += foodsMenu[i].showFoods();
}