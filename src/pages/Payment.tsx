import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Input, Button, Card } from '../components/ui'

export const Payment: React.FC = () => {
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('credit-card')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pickUpLocation: '',
    pickUpDate: '',
    pickUpTime: '',
    dropOffLocation: '',
    dropOffDate: '',
    dropOffTime: '',
    cardNumber: '',
    expirationDate: '',
    cardHolder: '',
    cvc: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle payment submission
    alert('Payment submitted successfully!')
    navigate('/')
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Billing Info */}
            <Card padding="md">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-secondary-500 text-xl font-bold mb-1">Billing Info</h2>
                  <p className="text-secondary-300 text-sm">Please enter your billing info</p>
                </div>
                <span className="text-secondary-300 text-sm">Step 1 of 4</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
                <Input
                  label="Phone Number"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
                <Input
                  label="Address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
                <Input
                  label="Town / City"
                  placeholder="Town or city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                />
              </div>
            </Card>

            {/* Rental Info */}
            <Card padding="md">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-secondary-500 text-xl font-bold mb-1">Rental Info</h2>
                  <p className="text-secondary-300 text-sm">Please select your rental date</p>
                </div>
                <span className="text-secondary-300 text-sm">Step 2 of 4</span>
              </div>

              {/* Pick-Up */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-6">
                  <input
                    type="radio"
                    id="pick-up-payment"
                    name="rental-type-payment"
                    defaultChecked
                    className="w-4 h-4 accent-primary-500"
                  />
                  <label htmlFor="pick-up-payment" className="text-secondary-500 font-semibold text-base">
                    Pick - Up
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Locations"
                    placeholder="Select your city"
                    value={formData.pickUpLocation}
                    onChange={(e) => handleInputChange('pickUpLocation', e.target.value)}
                  />
                  <Input
                    label="Date"
                    type="date"
                    value={formData.pickUpDate}
                    onChange={(e) => handleInputChange('pickUpDate', e.target.value)}
                  />
                  <Input
                    label="Time"
                    type="time"
                    value={formData.pickUpTime}
                    onChange={(e) => handleInputChange('pickUpTime', e.target.value)}
                  />
                </div>
              </div>

              {/* Drop-Off */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <input
                    type="radio"
                    id="drop-off-payment"
                    name="rental-type-payment"
                    className="w-4 h-4 accent-primary-500"
                  />
                  <label htmlFor="drop-off-payment" className="text-secondary-500 font-semibold text-base">
                    Drop - Off
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Locations"
                    placeholder="Select your city"
                    value={formData.dropOffLocation}
                    onChange={(e) => handleInputChange('dropOffLocation', e.target.value)}
                  />
                  <Input
                    label="Date"
                    type="date"
                    value={formData.dropOffDate}
                    onChange={(e) => handleInputChange('dropOffDate', e.target.value)}
                  />
                  <Input
                    label="Time"
                    type="time"
                    value={formData.dropOffTime}
                    onChange={(e) => handleInputChange('dropOffTime', e.target.value)}
                  />
                </div>
              </div>
            </Card>

            {/* Payment Method */}
            <Card padding="md">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-secondary-500 text-xl font-bold mb-1">Payment Method</h2>
                  <p className="text-secondary-300 text-sm">Please enter your payment method</p>
                </div>
                <span className="text-secondary-300 text-sm">Step 3 of 4</span>
              </div>

              {/* Payment Options */}
              <div className="space-y-6">
                {/* Credit Card */}
                <div
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    paymentMethod === 'credit-card'
                      ? 'border-primary-500 bg-primary-500/5'
                      : 'border-secondary-300/20'
                  }`}
                  onClick={() => setPaymentMethod('credit-card')}
                >
                  <div className="flex justify-between items-center mb-6">
                    <label className="text-secondary-500 font-semibold text-base flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="payment-method"
                        value="credit-card"
                        checked={paymentMethod === 'credit-card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 accent-primary-500"
                      />
                      Credit Card
                    </label>
                    <div className="flex gap-2">
                      <div className="w-12 h-8 bg-secondary-300/20 rounded" />
                      <div className="w-12 h-8 bg-secondary-300/20 rounded" />
                    </div>
                  </div>

                  {paymentMethod === 'credit-card' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <Input
                          label="Card Number"
                          placeholder="Card number"
                          value={formData.cardNumber}
                          onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                        />
                      </div>
                      <Input
                        label="Expiration Date"
                        placeholder="DD / MM / YY"
                        value={formData.expirationDate}
                        onChange={(e) => handleInputChange('expirationDate', e.target.value)}
                      />
                      <Input
                        label="Card Holder"
                        placeholder="Card holder"
                        value={formData.cardHolder}
                        onChange={(e) => handleInputChange('cardHolder', e.target.value)}
                      />
                      <Input
                        label="CVC"
                        placeholder="CVC"
                        value={formData.cvc}
                        onChange={(e) => handleInputChange('cvc', e.target.value)}
                      />
                    </div>
                  )}
                </div>

                {/* PayPal */}
                <div
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    paymentMethod === 'paypal'
                      ? 'border-primary-500 bg-primary-500/5'
                      : 'border-secondary-300/20'
                  }`}
                  onClick={() => setPaymentMethod('paypal')}
                >
                  <label className="flex justify-between items-center cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment-method"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 accent-primary-500"
                      />
                      <span className="text-secondary-500 font-semibold text-base">PayPal</span>
                    </div>
                    <div className="w-16 h-8 bg-secondary-300/20 rounded" />
                  </label>
                </div>

                {/* Bitcoin */}
                <div
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    paymentMethod === 'bitcoin'
                      ? 'border-primary-500 bg-primary-500/5'
                      : 'border-secondary-300/20'
                  }`}
                  onClick={() => setPaymentMethod('bitcoin')}
                >
                  <label className="flex justify-between items-center cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment-method"
                        value="bitcoin"
                        checked={paymentMethod === 'bitcoin'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 accent-primary-500"
                      />
                      <span className="text-secondary-500 font-semibold text-base">Bitcoin</span>
                    </div>
                    <div className="w-8 h-8 bg-secondary-300/20 rounded-full" />
                  </label>
                </div>
              </div>
            </Card>

            {/* Confirmation */}
            <Card padding="md">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-secondary-500 text-xl font-bold mb-1">Confirmation</h2>
                  <p className="text-secondary-300 text-sm">We are getting to the end. Just few clicks and your rental is ready!</p>
                </div>
                <span className="text-secondary-300 text-sm">Step 4 of 4</span>
              </div>

              <div className="space-y-4 mb-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 mt-1 accent-primary-500" />
                  <span className="text-secondary-400 text-base leading-relaxed">
                    I agree with sending an Marketing and newsletter emails. No spam, promissed!
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 mt-1 accent-primary-500" />
                  <span className="text-secondary-400 text-base leading-relaxed">
                    I agree with our terms and conditions and privacy policy.
                  </span>
                </label>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full md:w-auto"
                onClick={handleSubmit}
              >
                Rental Now
              </Button>

              <div className="mt-6 p-4 bg-background rounded-lg">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-success flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-secondary-500 font-semibold text-base mb-1">All your data are safe</h4>
                    <p className="text-secondary-400 text-sm leading-relaxed">
                      We are using the most advanced security to provide you the best experience ever.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1">
            <Card padding="md" className="sticky top-24">
              <h2 className="text-secondary-500 text-xl font-bold mb-6">Rental Summary</h2>
              <p className="text-secondary-300 text-sm mb-6">
                Prices may change depending on the length of the rental and the price of your rental car.
              </p>

              <div className="flex gap-4 mb-8">
                <div className="w-32 h-24 bg-information-500 rounded-lg flex items-center justify-center">
                  <img
                    src="./assets/images/car-placeholder.svg"
                    alt="Car"
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <div>
                  <h3 className="text-secondary-500 text-2xl font-bold mb-1">Nissan GT - R</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4].map((star) => (
                        <svg key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-secondary-300 text-xs">440+ Reviewer</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-secondary-300/20 pt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-secondary-400 text-base">Subtotal</span>
                  <span className="text-secondary-500 text-base font-semibold">$80.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-400 text-base">Tax</span>
                  <span className="text-secondary-500 text-base font-semibold">$0</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-background rounded-lg">
                <Input
                  placeholder="Apply promo code"
                  className="mb-0"
                />
              </div>

              <div className="mt-6 pt-6 border-t border-secondary-300/20">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-secondary-500 text-xl font-bold">Total Rental Price</span>
                  <span className="text-secondary-500 text-2xl font-bold">$80.00</span>
                </div>
                <p className="text-secondary-300 text-xs text-right">Overall price rental</p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
