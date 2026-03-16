import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

const products = [
{ id:"1", name:"Bedsheet Classic", price:799 },
{ id:"2", name:"Cotton Bedsheet", price:999 },
{ id:"3", name:"Luxury Bedsheet", price:1499 }
];

export default function App(){

const [cart,setCart] = useState([]);
const [wishlist,setWishlist] = useState([]);

const addToCart=(product)=>{
setCart([...cart,product]);
};

const addToWishlist=(product)=>{
setWishlist([...wishlist,product]);
};

return(

<View style={styles.container}>

<Text style={styles.title}>E-Commerce Store</Text>

<Text style={styles.subtitle}>Products</Text>

<FlatList
data={products}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(

<View style={styles.productCard}>

<Text style={styles.productName}>{item.name}</Text>
<Text>₹{item.price}</Text>

<Button
title="Add to Cart"
onPress={()=>addToCart(item)}
/>

<Button
title="Wishlist"
onPress={()=>addToWishlist(item)}
/>

</View>

)}
/>

<Text style={styles.subtitle}>Cart ({cart.length})</Text>

<FlatList
data={cart}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<Text>{item.name}</Text>
)}
/>

<Text style={styles.subtitle}>Wishlist ({wishlist.length})</Text>

<FlatList
data={wishlist}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<Text>{item.name}</Text>
)}
/>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:40,
backgroundColor:"#fff"
},

title:{
fontSize:28,
marginBottom:20
},

subtitle:{
fontSize:20,
marginTop:20
},

productCard:{
padding:15,
borderWidth:1,
marginTop:10
},

productName:{
fontSize:18
}

});