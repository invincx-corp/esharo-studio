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
    <Card>
      <CardHeader>
        <CardTitle>Shipping Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              value={shippingInfo.firstName}
              onChange={(e) => onShippingInfoChange({ firstName: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              value={shippingInfo.lastName}
              onChange={(e) => onShippingInfoChange({ lastName: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={shippingInfo.email}
              onChange={(e) => onShippingInfoChange({ email: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              value={shippingInfo.phone}
              onChange={(e) => onShippingInfoChange({ phone: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address">Address *</Label>
            <Input
              id="address"
              value={shippingInfo.address}
              onChange={(e) => onShippingInfoChange({ address: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              value={shippingInfo.city}
              onChange={(e) => onShippingInfoChange({ city: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="state">State/Province *</Label>
            <Input
              id="state"
              value={shippingInfo.state}
              onChange={(e) => onShippingInfoChange({ state: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="zipCode">ZIP/Postal Code *</Label>
            <Input
              id="zipCode"
              value={shippingInfo.zipCode}
              onChange={(e) => onShippingInfoChange({ zipCode: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="country">Country *</Label>
            <Select 
              value={shippingInfo.country} 
              onValueChange={(value) => onShippingInfoChange({ country: value })}
            >
              <SelectTrigger id="country">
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