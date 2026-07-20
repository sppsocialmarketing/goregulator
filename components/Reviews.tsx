const reviews = [
  'Honestly love this disposable. Great hit each time, tastes just like watermelon, and is smooth asf. I honestly didn’t know I was taking a hit for like 15–20 seconds—then all of a sudden I got a big a** cloud. Love the product.',
  'Hawaiian shave ice cart is very good. Tastes very good and has a happy, potent high.',
  'I’d dab it over the others and will be getting more of the Candy Fumez. The high alone negates all flavor requirements.'
];

export function Reviews() { return <section className="reviews"><div className="reviewIntro"><p className="eyebrow">Verified on Discord</p><h2>THE PEOPLE<br />HAVE SPOKEN.</h2><p>All reviews are submitted exclusively by verified customers through our dedicated Discord server.</p></div><div className="reviewStack">{reviews.map((review, index) => <blockquote key={review}><p>“{review}”</p><footer><span>0{index + 1}</span> Verified customer</footer></blockquote>)}</div></section>; }
