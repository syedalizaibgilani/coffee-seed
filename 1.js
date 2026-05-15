decument.querysalectorall('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e)) {
        e.preventDefault();
        decoment.querysalector(this. getAttribute('href')).
        scrollintoview({
            behavior: 'smooth'
            
        });
    });
}); 


const productcard = decoment.querysalectorall('.product-card')
productcard.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
})
