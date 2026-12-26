export const packageSize = 10
export const packageDiscount = 10

export const privatePrices = [
  { duration: '30 min', price: 18, packagePrice: 162 },
  { duration: '60 min', price: 25, packagePrice: 225 },
]

export const priceFor = (duration) => privatePrices.find((p) => p.duration === duration)?.price
