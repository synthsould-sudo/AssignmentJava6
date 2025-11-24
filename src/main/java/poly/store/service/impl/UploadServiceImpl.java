package poly.store.service.impl;

import java.io.File;
import java.io.IOException;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import poly.store.service.UploadService;

@Service
public class UploadServiceImpl implements UploadService {

    // ⭐ THƯ MỤC LƯU ẢNH NGOÀI PROJECT (KHÔNG BAO GIỜ MẤT)
    private final String UPLOAD_FOLDER = "C:/product-images/";

    @Override
    public File save(MultipartFile file, String folder) {
        try {
            // Tạo thư mục nếu chưa tồn tại
            File dir = new File(UPLOAD_FOLDER + folder);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            // Lưu file
            File saveFile = new File(dir, file.getOriginalFilename());
            file.transferTo(saveFile);

            return saveFile;

        } catch (IOException e) {
            throw new RuntimeException("Upload failed: " + e.getMessage());
        }
    }
}
