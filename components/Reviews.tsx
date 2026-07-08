const reviews = [
  'Honestly love this disposable great hit each time, taste just like watermelon and is smooth asf I honestly didnt know I was taking a hit for like 15-20 seconds then all of a sudden I got a big a** cloud. Love the product.',
  'Hawaiian shave ice cart is very good. taste very good and has a happy potent high.',
  "I'd dab it over the others and will be getting more of the candy fumez. The high alone negates all flavor requirements."
];

export function Reviews() {
  return (
    <section className="section reviews">
      <div className="sectionHeader">
        <p className="eyebrow">Verified Discord reviews</p>
        <h2>Real feedback from verified customers.</h2>
        <p>All reviews are submitted exclusively by verified customers through the dedicated Discord server.</p>
      </div>
      <div className="reviewGrid">
        {reviews.map((review, index) => (
          <blockquote key={review} className="reviewCard">
            <p>“{review}”</p>
            <footer>Verified Customer #{index + 1}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
