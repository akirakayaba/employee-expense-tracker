package info5153.labs.server.qr;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.MultiFormatWriter;
import com.google.zxing.client.j2se.MatrixToImageConfig;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import java.io.ByteArrayOutputStream;

@Component
public class QRCodeGenerator {
    public static byte[] generateQRCode(String content) {
        byte[] qrcode = null;
        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            // 256x256 grid of black/white modules representing the QR code
            BitMatrix matrix = new MultiFormatWriter().encode(content, BarcodeFormat.QR_CODE, 256, 256);
            // Turn the black/white grid into a PNG image and write it into baos
            MatrixToImageWriter.writeToStream(matrix, MediaType.IMAGE_PNG.getSubtype(), baos,
                    new MatrixToImageConfig());
            qrcode = baos.toByteArray();
        } catch (Exception ex) {
            System.out.println("QRcode failed " + ex.getMessage());
        }
        return qrcode;
    }
}
