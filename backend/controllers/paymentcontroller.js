const Stripe = require("stripe");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

exports.createCheckoutSession = async (req, res) => {
  try {

    const {
      concertName,
      ticketPrice,
      quantity
    } = req.body;

    const session =
      await stripe.checkout.sessions.create({
        payment_method_types: ["card"],

        line_items: [
          {
            price_data: {
              currency: "usd",

              product_data: {
                name: concertName
              },

              unit_amount: Math.round(
                ticketPrice * 100
              )
            },

            quantity: quantity
          }
        ],

        mode: "payment",

        success_url:
          "http://localhost:5173/payment-success",

        cancel_url:
          "http://localhost:5173/payment-cancel"
      });

    res.status(200).json({
      success: true,
      sessionId: session.id,
      url: session.url
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};