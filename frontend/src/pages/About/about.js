import React from 'react';
import Header from '../../layouts/Header';
const About = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Header />
    <div style={styles.container}>
      {/* Banner image */}
      <img
        src="../img/bn.png" // Đường dẫn thực tế của ảnh banner
        alt="SuperCar Banner"
        style={styles.banner}
      />

      <h1 style={styles.title}>Giới thiệu về công ty</h1>
      <p style={styles.text}>
        Siêu Xe - Audi, Lamborghini, BMW, Ferrari: Đỉnh Cao Của Hiệu Suất và Phong Cách.

        Những chiếc siêu xe của Audi, Lamborghini, BMW và Ferrari không chỉ là phương tiện di chuyển mà còn là biểu tượng của sức mạnh, tốc độ và sự đẳng cấp. Mỗi thương hiệu mang trong mình một câu chuyện riêng, nhưng đều có chung mục tiêu: đưa công nghệ và hiệu suất xe hơi lên tầm cao mới.
      </p>

      {/* Phần video */}
      <div style={styles.videoContainer}>
        <div style={styles.customFrame}>
          <iframe
            id="about-video"
            width="800"
            height="450"
            src="https://www.youtube.com/embed/2dIzuwy7GiU?autoplay=1&mute=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={styles.video}
          ></iframe>
        </div>
      </div>


     {/* Phần lợi ích dưới video */}
<div style={styles.benefitsContainer}>
  <div style={styles.benefit}>
    <h2 style={styles.benefitTitle}>Giảm Tiếng Ồn</h2>
    <p style={styles.benefitText}>
      Vật liệu cách âm giúp hấp thụ và giảm tiếng ồn từ môi trường bên trong lẫn bên ngoài. Bao gồm tiếng ồn trên đường, tiếng gió và tiếng ồn từ các phương tiện khác.
    </p>
  </div>
  <div style={styles.benefit}>
    <h2 style={styles.benefitTitle}>Chất Lượng Âm Thanh</h2>
    <p style={styles.benefitText}>
      Việc cách âm còn giúp nâng cao hệ thống âm thanh trong xe, giúp việc thưởng thức âm nhạc và đàm thoại bên trong xe chất lượng hơn.
    </p>
  </div>
  <div style={styles.benefit}>
    <h2 style={styles.benefitTitle}>Nâng Cao Trải Nghiệm</h2>
    <p style={styles.benefitText}>
      Cách âm xe hơi sẽ mang lại cảm giác sang trọng, riêng tư và yên tĩnh trong quá trình sử dụng xe, giúp bạn tận hưởng mọi hành trình với sự tập trung tối đa.
    </p>
  </div>
  <div style={styles.benefit}>
    <h2 style={styles.benefitTitle}>Tăng Cường Cách Nhiệt</h2>
    <p style={styles.benefitText}>
      Vật liệu cách nhiệt giúp giữ cho nhiệt độ bên trong xe ổn định, giảm việc tiêu thụ năng lượng cho điều hòa, tiết kiệm chi phí nhiên liệu.
    </p>
  </div>
  <div style={styles.benefit}>
    <h2 style={styles.benefitTitle}>Tiết Kiệm</h2>
    <p style={styles.benefitText}>
      Hệ thống cách âm và cách nhiệt giúp giảm tiếng ồn và tăng hiệu quả sử dụng năng lượng, mang đến sự tiết kiệm cho người dùng.
    </p>
  </div>
</div>

      {/* Tiếp tục phần nội dung */}
      {/* <p style={styles.text}>
        Audi, Lamborghini, BMW, và Ferrari là những thương hiệu hàng đầu với sự kết hợp giữa hiệu suất, công nghệ, và phong cách thiết kế độc đáo.
      </p> */}

      {/* Phần giới thiệu từng thương hiệu */}
      <div style={styles.imagesContainer}>
        <h1>Audi</h1>
        <p style={styles.text}>
          Audi là thương hiệu nổi tiếng với sự chính xác, sang trọng và hiệu suất cao.
          Những chiếc xe thể thao của Audi, đặc biệt là Audi R8, luôn được đánh giá cao về sức mạnh và kỹ thuật tinh xảo.
          R8 sử dụng động cơ V10 hút khí tự nhiên, mang đến khả năng tăng tốc mạnh mẽ nhưng vẫn giữ được sự linh hoạt và cân bằng.
          Hệ thống dẫn động 4 bánh Quattro của Audi tăng cường khả năng điều khiển, giúp xe vận hành tốt trong mọi điều kiện đường xá.
          Không chỉ có tốc độ, Audi còn chú trọng đến sự thoải mái và công nghệ hiện đại, với các tính năng như buồng lái ảo và nội thất cao cấp.
          Audi luôn tiên phong trong việc kết hợp công nghệ tương lai với cảm giác lái cổ điển, là lựa chọn hoàn hảo cho những ai mong muốn sự tiện dụng hàng ngày cùng với hiệu suất đường đua.
        </p>
        <img
          src="../img/ab1.png"
          alt="Audi R8"
          style={styles.image}
        />

        <h1>Lamborghini</h1>
        <p style={styles.text}>
          Lamborghini là biểu tượng của thiết kế táo bạo và sức mạnh không ngừng. Với những đường nét sắc bén, góc cạnh và động cơ gầm rú, Lamborghini nổi bật như một biểu tượng của sự táo bạo trong thế giới xe hơi.
          Những mẫu xe như Aventador và Huracán với động cơ V12 và V10 mang lại trải nghiệm lái xe mãnh liệt và phấn khích.
          Thiết kế của Lamborghini không chỉ nổi bật về mặt thẩm mỹ mà còn có tính năng khí động học, hỗ trợ hiệu suất vận hành của xe.
          Aventador với cửa mở kiểu cánh bướm và dáng xe thấp là điểm nhấn mọi nơi nó xuất hiện.
          Những chiếc Lamborghini không chỉ về sức mạnh mà còn là sự kết hợp giữa công nghệ tiên tiến và phong cách không thể nhầm lẫn.
        </p>
        <img
          src="../img/ab2.png"
          alt="Lamborghini Aventador"
          style={styles.image}
        />

        <h1>BMW</h1>
        <p style={styles.text}>
          BMW nổi tiếng với khả năng cân bằng giữa sang trọng và hiệu suất.
          Dòng xe M Series, tiêu biểu như BMW M8 Competition, đã đặt ra tiêu chuẩn trong lĩnh vực xe thể thao.
          M8, được trang bị động cơ V8 tăng áp kép, mang lại sức mạnh và sự chính xác tuyệt vời, tăng tốc từ 0-100 km/h chỉ trong vài giây.
          BMW chú trọng mang đến trải nghiệm lái đỉnh cao, nơi mà khả năng điều khiển, tốc độ và sự sang trọng giao thoa.
          Thiết kế trọng tâm thấp và hệ dẫn động cầu sau giúp xe có khả năng điều khiển sắc bén, mang lại sự thú vị khi lái trên cả đường cao tốc và những đoạn đường ngoằn ngoèo. Nội thất của BMW được thiết kế tỉ mỉ, kết hợp công nghệ hiện đại và trải nghiệm lái đẳng cấp.
        </p>
        <img
          src="../img/ab3.png"
          alt="BMW M8"
          style={styles.image}
        />

        <h1>Ferrari</h1>
        <p style={styles.text}>
          Ferrari là thương hiệu siêu xe huyền thoại, biểu tượng của đam mê, tốc độ và nghệ thuật chế tạo xe.
          Những mẫu xe như Ferrari 488 GTB và SF90 Stradale không chỉ nổi tiếng về tốc độ mà còn về sự tinh tế trong thiết kế và hiệu suất đỉnh cao.
          Ferrari 488 GTB, với động cơ V8 tăng áp kép, mang lại khả năng tăng tốc đáng kinh ngạc và khả năng điều khiển sắc bén.
          Thiết kế của Ferrari không chỉ mang tính thẩm mỹ mà còn tối ưu hóa khí động học, giúp xe vận hành mượt mà và nhanh chóng.
          Nội thất của Ferrari luôn tập trung vào người lái, với mọi điều khiển trong tầm tay, và sự sang trọng thể hiện qua từng chi tiết.
          Ferrari là sự kết hợp hoàn hảo giữa cảm xúc và công nghệ, mang lại trải nghiệm lái xe đầy cảm hứng.
        </p>
        <img
          src="../img/ab4.png"
          alt="Ferrari 488 GTB"
          style={styles.image}
        />
      </div>

      {/* Phần kết */}
      <p style={styles.text}>
        Chúng tôi cam kết cung cấp những dòng xe tốt nhất với dịch vụ hậu mãi tuyệt vời. Hãy ghé thăm showroom của chúng tôi để trải nghiệm các mẫu xe mới nhất! Đội ngũ chuyên nghiệp của chúng tôi sẵn sàng tư vấn và hỗ trợ bạn chọn lựa chiếc xe phù hợp với nhu cầu và phong cách sống.
      </p>
    </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#000', // Màu nền đen
    color: '#fff', // Màu chữ trắng
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  banner: {
    width: '100%',
    height: 'auto',
  },
  title: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '20px',
  },
  text: {
    fontSize: '1rem',
    lineHeight: '1.5',
    marginBottom: '20px',
  },
  videoContainer: {
    position: 'relative',
    height: '70vh', // Chiều cao video chiếm toàn bộ chiều cao trang
    overflow: 'hidden', // Ẩn phần thừa
  },
  customFrame: {
    position: 'relative',
    paddingBottom: '56.25%', // Tỷ lệ 16:9
    height: 0,
    overflow: 'hidden',
    maxWidth: '100%',
  },
  video: {
    width: '100%', // Đặt chiều rộng là 100%
    height: '100hv', // Tự động điều chỉnh chiều cao
    filter: 'brightness(1.1)', // Làm sáng video một chút
  },
    benefitsContainer: {
      display: 'flex',
      flexWrap: 'wrap', // Cho phép các phần tử xuống dòng
      justifyContent: 'space-around', // Giãn cách đều giữa các khung
      margin: '20px 0', // Khoảng cách trên và dưới
    },
    benefit: {
      backgroundColor: '#fff', // Màu nền trắng cho khung
      border: '1px solid #ccc', // Viền xám nhạt
      borderRadius: '8px', // Bo góc khung
      padding: '20px', // Khoảng cách bên trong
      width: '30%', // Chiều rộng của mỗi phần lợi ích
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', // Bóng đổ nhẹ
      marginBottom: '20px', // Khoảng cách giữa các khung
    },
    benefitTitle: {
      fontSize: '1.5rem', // Kích thước chữ tiêu đề
      marginBottom: '10px', // Khoảng cách dưới tiêu đề
      color: '#333', // Màu chữ tiêu đề
    },
    benefitText: {
      fontSize: '1rem', // Kích thước chữ nội dung
      color: '#666', // Màu chữ nội dung
    },
  
  imagesContainer: {
    textAlign: 'center',
  },
  image: {
    width: '80%',
    height: 'auto',
    margin: '20px 0',
  },
};

export default About;
