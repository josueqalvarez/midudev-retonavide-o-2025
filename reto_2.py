# En el taller de Santa hay un elfo becario que está aprendiendo a envolver regalos 🎁. Le han pedido que envuelva cajas usando solo texto… y lo hace más o menos bien. Le pasan dos parámetros:

#    size: el tamaño del regalo cuadrado
#    symbol: el carácter que el elfo usa para hacer el borde (cuando no se equivoca 😅)
#    El regalo debe cumplir:

#    Debe ser un cuadrado de size x size. El interior siempre está vacío (lleno de espacios), porque el elfo "aún no sabe dibujar el relleno". Si size < 2, devuelve una cadena vacía: el elfo lo intentó, pero se le perdió el regalo. El resultado final debe ser un string con salto     Sí, es un reto fácil… pero no queremos que despidan al becario. ¿Verdad?

def reto2(numero, simbolo):
    if numero < 2:
        return ''
    
    pri_ult = ''
    medio = ''

    for n in range(numero):
        pri_ult = pri_ult + simbolo
        if n == 0 or n == numero-1:
            medio = medio + simbolo
        else:
            medio = medio + " "

    for n in range(numero):
        if n == 0 or n == numero-1:
            print(pri_ult)
        else:
            print(medio)
        
        if n != numero - 1:
            print("\n")


reto2(12, "#")
