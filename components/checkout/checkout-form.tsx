"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ShippingInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

interface CheckoutFormProps {
  shippingInfo: ShippingInfo;
  onShippingInfoChange: (info: Partial<ShippingInfo>) => void;
}

export default function CheckoutForm({ shippingInfo, onShippingInfoChange }: CheckoutFormProps) {
  return (
    <Card className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000]">
      <CardHeader className="p-3.5 xs:p-5 sm:p-6 pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-xl font-bold">Shipping Information</CardTitle>
      </CardHeader>
      <CardContent className="p-3.5 xs:p-5 sm:p-6 pt-0 sm:pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="firstName" className="text-xs sm:text-sm">First Name *</Label>
            <Input
              id="firstName"
              value={shippingInfo.firstName}
              onChange={(e) => onShippingInfoChange({ firstName: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="lastName" className="text-xs sm:text-sm">Last Name *</Label>
            <Input
              id="lastName"
              value={shippingInfo.lastName}
              onChange={(e) => onShippingInfoChange({ lastName: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="email" className="text-xs sm:text-sm">Email *</Label>
            <Input
              id="email"
              type="email"
              value={shippingInfo.email}
              onChange={(e) => onShippingInfoChange({ email: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="phone" className="text-xs sm:text-sm">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              value={shippingInfo.phone}
              onChange={(e) => onShippingInfoChange({ phone: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2 md:col-span-2">
            <Label htmlFor="address" className="text-xs sm:text-sm">Address *</Label>
            <Input
              id="address"
              value={shippingInfo.address}
              onChange={(e) => onShippingInfoChange({ address: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="city" className="text-xs sm:text-sm">City *</Label>
            <Input
              id="city"
              value={shippingInfo.city}
              onChange={(e) => onShippingInfoChange({ city: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="state" className="text-xs sm:text-sm">State/Province *</Label>
            <Input
              id="state"
              value={shippingInfo.state}
              onChange={(e) => onShippingInfoChange({ state: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="zipCode" className="text-xs sm:text-sm">ZIP/Postal Code *</Label>
            <Input
              id="zipCode"
              value={shippingInfo.zipCode}
              onChange={(e) => onShippingInfoChange({ zipCode: e.target.value })}
              required
              className="text-xs sm:text-sm h-9 sm:h-10"
            />
          </div>
          
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="country" className="text-xs sm:text-sm">Country *</Label>
            <Select 
              value={shippingInfo.country} 
              onValueChange={(value) => onShippingInfoChange({ country: value })}
            >
              <SelectTrigger id="country" className="text-xs sm:text-sm h-9 sm:h-10">
                <SelectValue placeholder="Select Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="US">United States</SelectItem>
                <SelectItem value="CA">Canada</SelectItem>
                <SelectItem value="GB">United Kingdom</SelectItem>
                <SelectItem value="AU">Australia</SelectItem>
                <SelectItem value="IN">India</SelectItem>
                <SelectItem value="DE">Germany</SelectItem>
                <SelectItem value="FR">France</SelectItem>
                <SelectItem value="JP">Japan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
