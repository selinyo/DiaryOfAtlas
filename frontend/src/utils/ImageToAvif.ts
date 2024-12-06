import axios from 'axios';
import sharp from 'sharp';

export async function imageAddressToBuffer(address: string) {
    try {
        const response = await axios.get(address, {responseType: 'arraybuffer'})
        const imageBuffer = Buffer.from(response.data);
        const avifBuffer = await sharp(imageBuffer).toFormat('avif', {quality: 30, compression: 'av1'}).toBuffer();
        return `data:image/avif;base64,${avifBuffer.toString('base64')}`;
    } catch (error) {
        console.error('Could not convert image to AVIF: ', error);
    }
}