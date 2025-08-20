const { getConnection } = require('./database_sqlite');

async function initFoods() {
  const db = getConnection();
  
  // Dữ liệu foods
  const foods = [
    // === ĐỒ VIỆT ===
    {
      name: 'Phở Bò',
      description: 'Phở bò truyền thống với nước dùng đậm đà, bánh phở mềm mại',
      price: 45000,
      image: 'https://cdn.tgdd.vn/Files/2022/01/25/1412805/cach-nau-pho-bo-nam-dinh-chuan-vi-thom-ngon-nhu-hang-quan-202201250313281452.jpg',
      category: 'Đồ Việt',
      rating: 4.8
    },
    {
      name: 'Bún Chả Hà Nội',
      description: 'Bún chả truyền thống với thịt nướng thơm ngon',
      price: 35000,
      image: 'https://cdn.xanhsm.com/2025/01/bceca22e-bun-cha-ha-noi-o-tphcm-1-min.jpg',
      category: 'Đồ Việt',
      rating: 4.6
    },
    {
      name: 'Bún Bò Huế',
      description: 'Bún bò Huế cay nồng với nước dùng đậm đà, thịt bò mềm',
      price: 55000,
      image: 'https://file.hstatic.net/200000700229/article/bun-bo-hue-1_da318989e7c2493f9e2c3e010e722466.jpg',
      category: 'Đồ Việt',
      rating: 4.7
    },
    {
      name: 'Cơm Tấm',
      description: 'Cơm tấm với sườn nướng, chả trứng và đồ chua',
      price: 40000,
      image: 'https://static.vinwonders.com/production/com-tam-sai-gon-banner.jpg',
      category: 'Đồ Việt',
      rating: 4.5
    },
    {
      name: 'Bánh Mì Thịt Nướng',
      description: 'Bánh mì giòn với thịt nướng, rau sống và sốt mayonnaise',
      price: 25000,
      image: 'https://www.bigc.vn/files/cam-nang-mua-sam-27-11-2023-14-35-21/vao-bep-cung-go-27-11-2023-14-39-10/cach-lam-banh-mi-thit-nuong.jpg',
      category: 'Đồ Việt',
      rating: 4.4
    },
    {
      name: 'Gỏi Cuốn',
      description: 'Gỏi cuốn tôm thịt với bánh tráng, rau sống và nước mắm pha',
      price: 30000,
      image: 'https://barona.vn/storage/meo-vat/51/cach-lam-pho-cuon-thit-bo.jpg',
      category: 'Đồ Việt',
      rating: 4.3
    },
    {
      name: 'Chả Cá Lã Vọng',
      description: 'Chả cá Lã Vọng truyền thống với nghệ, thì là và bánh đa',
      price: 65000,
      image: 'https://www.cet.edu.vn/wp-content/uploads/2018/08/cha-ca-la-vong.jpg',
      category: 'Đồ Việt',
      rating: 4.6
    },
    {
      name: 'Bún Riêu Cua',
      description: 'Bún riêu cua với nước dùng cua đậm đà, chả cua và huyết',
      price: 50000,
      image: 'https://i-giadinh.vnecdn.net/2023/10/05/Thnhphm33-1696489319-7093-1696489497.jpg',
      category: 'Đồ Việt',
      rating: 4.4
    },

    // === TRÀ SỮA ===
    {
      name: 'Trà Sữa Trân Châu',
      description: 'Trà sữa đen với trân châu đường đen giòn dai',
      price: 25000,
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjWSVRFx9gN492PTDR-GSUJJy4G6rIqtZJmBdqnWggJEJ0YfVLGODSgXEhL-XrKW6O87gNHe7DSF6KRPNyOVVEjw_P2PzsVSNXX8mwvcUT-2Yj404xWzwf9yvaOjdp2q3Idtsmh7RbAOuI/s16000-rw/Tra-sua-tran-chau-1.pnghttps://images.unsplash.com/photo-1558857563-b371033873b8?w=400',
      category: 'Trà Sữa',
      rating: 4.5
    },
    {
      name: 'Trà Sữa Matcha',
      description: 'Trà sữa matcha Nhật Bản với hương vị đắng nhẹ',
      price: 30000,
      image: 'https://cdn.tgdd.vn/2021/04/CookRecipe/GalleryStep/thanh-pham-1340.jpg',
      category: 'Trà Sữa',
      rating: 4.6
    },
    {
      name: 'Trà Sữa Hồng Trà',
      description: 'Trà sữa hồng trà với hương vị trái cây tự nhiên',
      price: 28000,
      image: 'https://www.tita.art/wp-content/uploads/2023/07/pha-hong-tra.jpg',
      category: 'Trà Sữa',
      rating: 4.4
    },
    {
      name: 'Trà Sữa Olong',
      description: 'Trà sữa olong với hương vị trà thơm nồng',
      price: 27000,
      image: 'https://static.wixstatic.com/media/57d3ad_eb3fc685e016483bbf860c01f0fdb13f~mv2.png/v1/fill/w_568,h_444,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/57d3ad_eb3fc685e016483bbf860c01f0fdb13f~mv2.png',
      category: 'Trà Sữa',
      rating: 4.3
    },
    {
      name: 'Trà Sữa Socola',
      description: 'Trà sữa socola đậm đà với kem tươi',
      price: 32000,
      image: 'https://file.hstatic.net/200000868155/article/1926-post-cach-lam-tra-sua-socola-beo-thom-don-gian-tai-nha-1_71b1f57096264ee8899f692b1dfe798f.jpg',
      category: 'Trà Sữa',
      rating: 4.5
    },
    {
      name: 'Trà Sữa Dâu Tây',
      description: 'Trà sữa dâu tây với hương vị trái cây tươi mát',
      price: 29000,
      image: 'https://dayphache.edu.vn/wp-content/uploads/2022/02/tra-sua-dau-thom-mat.jpg',
      category: 'Trà Sữa',
      rating: 4.4
    },

    // === ĐỒ NHẬT ===
    {
      name: 'Sushi Cá Hồi',
      description: 'Sushi cá hồi tươi với cơm dẻo thơm',
      price: 120000,
      image: 'https://vcdn1-dulich.vnecdn.net/2022/03/31/277264105-263398669342279-4587-4317-5770-1648712767.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=3yEwC3a4EMfgIow_sdxQRQ',
      category: 'Đồ Nhật',
      rating: 4.9
    },
    {
      name: 'Ramen Miso',
      description: 'Ramen miso với nước dùng đậm đà, thịt heo và trứng',
      price: 85000,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMIepz2ae9Apf9z8L0LpzrLNFT0Wcv5_nHiQ&s',
      category: 'Đồ Nhật',
      rating: 4.7
    },
    {
      name: 'Tonkatsu',
      description: 'Thịt heo tẩm bột chiên giòn với sốt tonkatsu',
      price: 95000,
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tonkatsu_of_Kimukatsu.jpg/1200px-Tonkatsu_of_Kimukatsu.jpg',
      category: 'Đồ Nhật',
      rating: 4.6
    },
    {
      name: 'Tempura',
      description: 'Tôm và rau củ tẩm bột chiên giòn với nước chấm',
      price: 78000,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQHDS4k_XMABZYxPrA05U30Q20YXqsf_CqQA&s',
      category: 'Đồ Nhật',
      rating: 4.5
    },
    {
      name: 'Udon',
      description: 'Mì udon với nước dùng dashi và thịt bò',
      price: 68000,
      image: 'https://www.justonecookbook.com/wp-content/uploads/2024/03/Kake-Udon-7549-I-1-480x270.jpg',
      category: 'Đồ Nhật',
      rating: 4.4
    },
    {
      name: 'Yakitori',
      description: 'Xiên gà nướng với sốt teriyaki truyền thống',
      price: 45000,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVxdc0BKdwl9qRXgJgV__SqniVa22hNXsjnQ&s',
      category: 'Đồ Nhật',
      rating: 4.3
    },
    {
      name: 'Sashimi Tổng Hợp',
      description: 'Sashimi tươi với các loại cá đa dạng',
      price: 150000,
      image: 'https://tokyodeli.com.vn/Data/Sites/3/Product/2358/tổng-hợp-a.jpg',
      category: 'Đồ Nhật',
      rating: 4.8
    },
    {
      name: 'Bento Box',
      description: 'Hộp cơm Nhật với cơm, thịt, rau và trứng',
      price: 75000,
      image: 'https://images.ctfassets.net/uexfe9h31g3m/1U6nlMCqlq8fEauB9W3n7D/27a4d29d120b4631d899637913ad279d/High_protein_snack_bento_box_1024x768.jpg?q=90&w=1200&h=600',
      category: 'Đồ Nhật',
      rating: 4.5
    },

    // === ĐỒ TRUNG ===
    {
      name: 'Vịt Quay Bắc Kinh',
      description: 'Vịt quay Bắc Kinh truyền thống với da giòn, thịt mềm',
      price: 180000,
      image: 'https://cdn.tgdd.vn/2021/05/CookProduct/2-1200x676.jpg',
      category: 'Đồ Trung',
      rating: 4.7
    },
    {
      name: 'Dimsum Hải Sản',
      description: 'Dimsum hải sản với bánh bột gạo mỏng',
      price: 65000,
      image: 'https://monngonmoingay.com/wp-content/smush-webp/2016/10/710-DimSumHaiSan-540-360.jpg.webp',
      category: 'Đồ Trung',
      rating: 4.6
    },
    {
      name: 'Mì Xào Hải Sản',
      description: 'Mì xào với hải sản tươi và rau cải',
      price: 58000,
      image: 'https://cdn.tgdd.vn/2020/09/CookProduct/1200KoreanSpicyGarlicSeafoodNoodles18-L-1200x676-1.jpg',
      category: 'Đồ Trung',
      rating: 4.4
    },
    {
      name: 'Cơm Chiên Dương Châu',
      description: 'Cơm chiên với trứng, thịt và rau củ',
      price: 45000,
      image: 'https://i-giadinh.vnecdn.net/2022/12/30/Buoc-4-4-4790-1672386702.jpg',
      category: 'Đồ Trung',
      rating: 4.3
    },
    {
      name: 'Súp Vịt Tiềm',
      description: 'Súp vịt tiềm thuốc bắc với hương vị đậm đà',
      price: 85000,
      image: 'https://i.ytimg.com/vi/bMROZrpaDMU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAhZja7aDbHWALXyEe5zWvipbW97g',
      category: 'Đồ Trung',
      rating: 4.5
    },
    {
      name: 'Gà Xào Sả Ớt',
      description: 'Gà xào với sả, ớt và nấm đông cô',
      price: 72000,
      image: 'https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/2024_2_21_638441517210187797_cach-lam-uc-ga-xao-sa-ot-hinh-1.jpg',
      category: 'Đồ Trung',
      rating: 4.4
    },
    {
      name: 'Tôm Chiên Xù',
      description: 'Tôm chiên xù với sốt chua ngọt',
      price: 68000,
      image: 'https://cdn.tgdd.vn/2022/09/CookDish/2-cach-lam-tom-chien-xu-rao-dau-gion-rum-ai-cung-me-avt-1200x676.jpg',
      category: 'Đồ Trung',
      rating: 4.3
    },
    {
      name: 'Bánh Bao Nhân Thịt',
      description: 'Bánh bao hấp với nhân thịt và trứng cút',
      price: 25000,
      image: 'https://cdn.tgdd.vn/2021/11/CookDish/cach-lam-banh-bao-nhan-thit-mien-thom-ngon-de-lam-avt-1200x676.jpg',
      category: 'Đồ Trung',
      rating: 4.2
    },

    // === ĐỒ HÀN ===
    {
      name: 'Kimbap Hải Sản',
      description: 'Kimbap cuốn hải sản tươi với rau củ giòn',
      price: 55000,
      image: 'https://cdn.tgdd.vn/2020/11/CookProduct/gimpapnè-1200x676.jpg',
      category: 'Đồ Hàn',
      rating: 4.4
    },
    {
      name: 'Bibimbap',
      description: 'Cơm trộn với rau củ, thịt và trứng',
      price: 65000,
      image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Dolsot-bibimbap.jpg',
      category: 'Đồ Hàn',
      rating: 4.5
    },
    {
      name: 'Bulgogi',
      description: 'Thịt bò nướng với sốt bulgogi truyền thống',
      price: 85000,
      image: 'https://s23209.pcdn.co/wp-content/uploads/2019/04/240124_DD_korean-beef-bulgogi_274.jpg',
      category: 'Đồ Hàn',
      rating: 4.6
    },
    {
      name: 'Japchae',
      description: 'Miến xào với rau củ và thịt bò',
      price: 58000,
      image: 'https://mia.vn/media/uploads/blog-du-lich/japchae-1-1746501471.jpg',
      category: 'Đồ Hàn',
      rating: 4.3
    },
    {
      name: 'Tteokbokki',
      description: 'Bánh gạo cay với sốt gochujang',
      price: 42000,
      image: 'https://www.daesangducviet.com.vn/wp-content/uploads/2024/06/istockphoto-1253629795-612x612.jpg',
      category: 'Đồ Hàn',
      rating: 4.4
    },
    {
      name: 'Samgyeopsal',
      description: 'Thịt ba chỉ nướng với rau sống và kimchi',
      price: 95000,
      image: 'https://mia.vn/media/uploads/blog-du-lich/say-dam-huong-vi-mon-an-samgyeopsal-01-1706927555.jpg',
      category: 'Đồ Hàn',
      rating: 4.5
    },
    {
      name: 'Dakgalbi',
      description: 'Gà xào cay với rau củ và bánh gạo',
      price: 78000,
      image: 'https://assets.bonappetit.com/photos/5fd2a19cd597aa87eb924b1e/1:1/w_2560%2Cc_limit/Basically-Dakgalbi-2.jpg',
      category: 'Đồ Hàn',
      rating: 4.3
    },
    {
      name: 'Haemul Pajeon',
      description: 'Bánh kếp hải sản với hành lá',
      price: 48000,
      image: 'https://takestwoeggs.com/wp-content/uploads/2024/08/Sliced-Korean-Seafood-Pancake-Haemul-Pajeon.jpg',
      category: 'Đồ Hàn',
      rating: 4.2
    },

    // === ĐỒ TÂY ===
    {
      name: 'Pizza Margherita',
      description: 'Pizza truyền thống với sốt cà chua, phô mai mozzarella',
      price: 95000,
      image: 'https://file.hstatic.net/1000389344/file/margherita_24fb21d879184ef68c1ebb2faa9af975_grande.jpg',
      category: 'Đồ Tây',
      rating: 4.6
    },
    {
      name: 'Steak Bò',
      description: 'Steak bò nướng vừa với khoai tây chiên',
      price: 180000,
      image: 'https://cdn.tgdd.vn/2020/11/CookProduct/1-1200x676-22.jpg',
      category: 'Đồ Tây',
      rating: 4.8
    },
    {
      name: 'Burger Bò',
      description: 'Burger bò với phô mai, rau sống và sốt đặc biệt',
      price: 75000,
      image: 'https://cdn.tgdd.vn/2020/07/CookProductThumb/59-620x620-3.jpg',
      category: 'Đồ Tây',
      rating: 4.5
    },
    {
      name: 'Pasta Carbonara',
      description: 'Mì Ý với sốt kem, thịt xông khói và phô mai parmesan',
      price: 68000,
      image: 'https://www.cookingclassy.com/wp-content/uploads/2020/10/spaghetti-carbonara-01-500x500.jpg ',
      category: 'Đồ Tây',
      rating: 4.4
    },
    {
      name: 'Salad Caesar',
      description: 'Salad rau xanh với sốt caesar và bánh mì nướng',
      price: 45000,
      image: 'https://cdn.tgdd.vn/2021/11/CookRecipe/GalleryStep/thanh-pham-233.jpg',
      category: 'Đồ Tây',
      rating: 4.3
    },
    {
      name: 'Gà Nướng BBQ',
      description: 'Gà nướng BBQ với sốt đặc biệt và khoai tây',
      price: 85000,
      image: 'https://wikifood.vn/wp-content/uploads/2023/04/canh-ga-bbq1.jpg',
      category: 'Đồ Tây',
      rating: 4.5
    },
    {
      name: 'Cá Hồi Nướng',
      description: 'Cá hồi nướng với rau củ và sốt chanh',
      price: 120000,
      image: 'https://cdn.tgdd.vn/2020/12/CookRecipe/GalleryStep/thanh-pham-739.jpg',
      category: 'Đồ Tây',
      rating: 4.6
    },
    {
      name: 'Lasagna',
      description: 'Lasagna với thịt bò, phô mai và sốt cà chua',
      price: 78000,
      image: 'https://core.afg.vn/uploads/images/Lasagna-1.jpg',
      category: 'Đồ Tây',
      rating: 4.4
    }
  ];
  
  return new Promise((resolve, reject) => {
    console.log('Bắt đầu khởi tạo foods...');
    
    db.run('DELETE FROM foods', (err) => {
      if (err) {
        console.error('Lỗi xóa foods cũ:', err);
        reject(err);
        return;
      }
      
      console.log('Đã xóa foods cũ');
      
      const stmt = db.prepare('INSERT INTO foods (name, description, price, image, category, rating) VALUES (?, ?, ?, ?, ?, ?)');
      
      let completed = 0;
      const total = foods.length;
      
      foods.forEach((food) => {
        stmt.run([food.name, food.description, food.price, food.image, food.category, food.rating], (err) => {
          if (err) {
            console.error('Lỗi thêm food:', err);
          } else {
            completed++;
            console.log(`Thêm food: ${food.name} (${completed}/${total})`);
          }
          
          if (completed === total) {
            stmt.finalize();
            console.log('Hoàn thành khởi tạo foods!');
            resolve();
          }
        });
      });
    });
  });
}

module.exports = { initFoods }; 