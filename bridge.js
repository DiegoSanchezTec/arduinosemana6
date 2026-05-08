import axios from 'axios'
import { SerialPort } from 'serialport'

const arduino = new SerialPort({
    path: 'COM4',
    baudRate: 9600
})

console.log('Bridge iniciado')

setInterval(async () => {

    try {

        const response = await axios.get(
            'http://192.168.1.101:3001/irrigation'
        )

        const irrigation =
            response.data.irrigation

        console.log(
            'Irrigation:',
            irrigation
        )

        if (irrigation) {

            arduino.write('1')

        } else {

            arduino.write('0')
        }

    } catch (error) {

        console.log(error.message)
    }

}, 2000)
