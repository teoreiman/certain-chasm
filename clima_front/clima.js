
function changeCity(city){

    const cityText = document.getElementById("city")
    const temp = document.getElementById("temp")
    const estado = document.getElementById("estado")
    
    if(city === "baires"){
    cityText.textContent = "Buenos Aires"
    temp.textContent = "25°C"
    estado.textContent = "Soleado"
    }
    
    if(city === "madrid"){
    cityText.textContent = "Madrid"
    temp.textContent = "18°C"
    estado.textContent = "Nublado"
    }
    
    if(city === "paris"){
    cityText.textContent = "París"
    temp.textContent = "16°C"
    estado.textContent = "Lluvioso"
    }
    
    if(city === "tokyo"){
    cityText.textContent = "Tokio"
    temp.textContent = "27°C"
    estado.textContent = "Húmedo"
    }
    
    if(city === "newyork"){
    cityText.textContent = "New York"
    temp.textContent = "14°C"
    estado.textContent = "Ventoso"
    }
    
    }