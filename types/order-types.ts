


interface MenuItem{
  id:number;
  name:string;
  price:number;
  category:string;
}

interface CartItem extends MenuItem{
  quantity:number;
}

interface OrderData{
  items:CartItem[];
  total:number;
  orderId:string | number;
  timestamp:string;
}


enum OrderStatus {
    Pending = "PENDING",
    Processing = "PROCESSING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED",
    Cancelled = "CANCELLED"
}

export {};



export {};