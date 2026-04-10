export enum PromoCodeError {
  ALREADY_EXISTS = 'Promo code already exists',
  NOT_FOUND = 'Promo code not found',
  EXPIRED = 'Promo code has expired',
}

export enum ActivationError {
  NOT_FOUND = 'Activation not found',
  LIMIT_REACHED = 'Activation limit reached',
  ALREADY_ACTIVATED = 'This email already activated this promo code',
}
