const { createClient } = window.supabase
const mysupabase = createClient(
"https://aonrjcohmvxaleziockz.supabase.co",
"sb_publishable_gNWkwWCmotp1zRvXZtY6lg_XW3NzPVx"
)
window.registrar = async function () {

  const nombre = document.getElementById("nombre").value
const celular = document.getElementById("celular").value
const email = document.getElementById("email").value
const password = document.getElementById("password").value

if(!nombre || !celular || !email || !password){
alert("Completa todos los campos")
return
}


// verificar contraseña
const { data: codigos,error } = await mysupabase
.from("codigos")
.select("*")
.eq("password", password)
.single()

console.log(codigos)
console.log(error)
console.log(password)
if(!codigos){
alert("Contraseña inválida")
return
}

if(codigos.usado){
alert("Esta contraseña ya fue utilizada")
return
}


// guardar usuario
await mysupabase.from("invitados").insert({
nombre,
celular,
email,
password_usado:password
})

console.log(error)

// bloquear contraseña
await mysupabase
.from("codigos")
.update({usado:true})
.eq("password",password)

alert("Registro exitoso")

}
