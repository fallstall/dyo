import sauna from '@/assets/images/sauna.png'
import tub from '@/assets/images/hot-tub.png'
import quad from '@/assets/images/atv.png'
import sup from '@/assets/images/paddleboards.png'
import boat from '@/assets/images/rowboat.png'

export const services = {
    tub: { name: 'Сибирский чан', icon: 'hot-tub', price: 6500 },
    quad: { name: 'Квадроцикл', icon: 'atv', price: 3000 },
    sauna: { name: 'Баня', icon: 'sauna', price: 5000 },
    meals: { name: 'Питание', icon: 'meals', price: 1200 },
    sup: { name: 'Сапборд', icon: 'paddleboard', price: 1000 },
    transfer: { name: 'Трансфер до домика', icon: 'transfer', price: 2000 },
}

export type Service = keyof typeof services

export const activities = [
    { id: 'sauna', title: 'Баня на дровах', image: sauna },
    { id: 'tub', title: 'Сибирский чан', image: tub },
    { id: 'quad', title: 'Квадроцикл', image: quad },
    { id: 'sup', title: 'Сап борд', image: sup },
    { id: null, title: 'Лодка', image: boat },
] as const
