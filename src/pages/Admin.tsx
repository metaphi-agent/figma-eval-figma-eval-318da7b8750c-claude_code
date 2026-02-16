import React from 'react'
import { TrendingUp, Fuel, Users, Car } from 'lucide-react'
import { Card } from '../components/ui'

export const Admin: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <h1 className="text-secondary-500 text-3xl font-bold mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card padding="md">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary-500/10 rounded-lg">
                <Car className="w-6 h-6 text-primary-500" />
              </div>
              <span className="text-success text-sm font-semibold">+12%</span>
            </div>
            <h3 className="text-secondary-400 text-sm mb-1">Total Cars</h3>
            <p className="text-secondary-500 text-3xl font-bold">120</p>
          </Card>

          <Card padding="md">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-information-500/10 rounded-lg">
                <Users className="w-6 h-6 text-information-500" />
              </div>
              <span className="text-success text-sm font-semibold">+8%</span>
            </div>
            <h3 className="text-secondary-400 text-sm mb-1">Total Rentals</h3>
            <p className="text-secondary-500 text-3xl font-bold">458</p>
          </Card>

          <Card padding="md">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-error/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-error" />
              </div>
              <span className="text-success text-sm font-semibold">+24%</span>
            </div>
            <h3 className="text-secondary-400 text-sm mb-1">Revenue</h3>
            <p className="text-secondary-500 text-3xl font-bold">$32.5K</p>
          </Card>

          <Card padding="md">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <Fuel className="w-6 h-6 text-success" />
              </div>
              <span className="text-success text-sm font-semibold">+5%</span>
            </div>
            <h3 className="text-secondary-400 text-sm mb-1">Fuel Usage</h3>
            <p className="text-secondary-500 text-3xl font-bold">12.5K L</p>
          </Card>
        </div>

        {/* Chart Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card padding="md" className="lg:col-span-2">
            <h2 className="text-secondary-500 text-xl font-bold mb-6">Rental Statistics</h2>
            <div className="h-[300px] bg-background rounded-lg flex items-center justify-center">
              <p className="text-secondary-300 text-lg">Chart visualization goes here</p>
            </div>
          </Card>

          <Card padding="md">
            <h2 className="text-secondary-500 text-xl font-bold mb-6">Top 5 Rented Cars</h2>
            <div className="space-y-4">
              {[
                { name: 'Nissan GT-R', count: 45, color: 'bg-primary-500' },
                { name: 'Koenigsegg', count: 38, color: 'bg-information-500' },
                { name: 'Rolls-Royce', count: 32, color: 'bg-success' },
                { name: 'CR-V', count: 28, color: 'bg-error' },
                { name: 'All New Rush', count: 24, color: 'bg-secondary-300' },
              ].map((car, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-secondary-500 text-sm font-semibold">{car.name}</span>
                    <span className="text-secondary-400 text-sm">{car.count} rentals</span>
                  </div>
                  <div className="w-full h-2 bg-secondary-300/20 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${car.color} rounded-full transition-all`}
                      style={{ width: `${(car.count / 45) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card padding="md">
          <h2 className="text-secondary-500 text-xl font-bold mb-6">Recent Transactions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-secondary-300/20">
                  <th className="text-left text-secondary-400 text-sm font-semibold pb-4">No</th>
                  <th className="text-left text-secondary-400 text-sm font-semibold pb-4">Car Name</th>
                  <th className="text-left text-secondary-400 text-sm font-semibold pb-4">Customer</th>
                  <th className="text-left text-secondary-400 text-sm font-semibold pb-4">Date</th>
                  <th className="text-left text-secondary-400 text-sm font-semibold pb-4">Price</th>
                  <th className="text-left text-secondary-400 text-sm font-semibold pb-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 1, car: 'Nissan GT-R', customer: 'Alex Stanton', date: '21 July 2022', price: '$80.00', status: 'Completed' },
                  { id: 2, car: 'Koenigsegg', customer: 'Skylar Dias', date: '20 July 2022', price: '$99.00', status: 'Completed' },
                  { id: 3, car: 'Rolls-Royce', customer: 'John Doe', date: '19 July 2022', price: '$96.00', status: 'Pending' },
                  { id: 4, car: 'CR-V', customer: 'Jane Smith', date: '18 July 2022', price: '$80.00', status: 'Completed' },
                ].map((transaction) => (
                  <tr key={transaction.id} className="border-b border-secondary-300/10">
                    <td className="py-4 text-secondary-500 text-sm">{transaction.id}</td>
                    <td className="py-4 text-secondary-500 text-sm font-semibold">{transaction.car}</td>
                    <td className="py-4 text-secondary-400 text-sm">{transaction.customer}</td>
                    <td className="py-4 text-secondary-400 text-sm">{transaction.date}</td>
                    <td className="py-4 text-secondary-500 text-sm font-semibold">{transaction.price}</td>
                    <td className="py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded text-xs font-semibold ${
                          transaction.status === 'Completed'
                            ? 'bg-success/10 text-success'
                            : 'bg-secondary-300/20 text-secondary-400'
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  )
}
