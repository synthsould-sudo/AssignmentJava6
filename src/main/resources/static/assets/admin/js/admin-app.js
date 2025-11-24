app = angular.module("app", ["ngRoute"]);

app.run(function($http, $rootScope){
    $http.get(`/rest/security/authentication`).then(resp => {
    	if(resp.data){
    		$auth = $rootScope.$auth = resp.data;
        	$http.defaults.headers.common["Authorization"] = $auth.token;
    	}
    });
    
    // Đảm bảo $rootScope có thể gọi hàm loadUserInfo
    $rootScope.loadUserInfo = function() {
        // Tên endpoint tôi đã sửa lại thành "/current" theo tiêu chuẩn RESTful
        $http.get('/rest/accounts/current') 
            .then(function(response) {
                // LƯU VÀO $rootScope.currentUser
                $rootScope.currentUser = response.data;
            })
            .catch(function(error) {
                console.error("Lỗi khi lấy thông tin người dùng:", error);
                $rootScope.currentUser = { fullName: 'Guest', username: 'guest' };
            });
    };
    
    // Gọi hàm loadUserInfo sau khi ứng dụng chạy
    $rootScope.loadUserInfo();
});
app.config(function ($routeProvider) {
  $routeProvider
    .when("/product", {
      templateUrl: "/assets/admin/product/index.html",
      controller: "product-ctrl"
    })
	.when("/category", {
	     templateUrl: "/assets/admin/category/index.html",
	     controller: "category-ctrl"
	   })
    .when("/authorize", {
      templateUrl: "/assets/admin/authority/index.html",
      controller: "authority-ctrl"
    })
    .when("/unauthorized", {
      templateUrl: "/assets/admin/authority/unauthorized.html",
      controller: "authority-ctrl"
    })
    .otherwise({
      template: "<h1 class='text-center'>FPT Polytechnic Administration</h1>"
    });
});
