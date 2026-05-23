(function () {
    'use strict';

    angular.module('umbraco').controller('BrightEdgeController', BrightEdgeController);
    angular.module('umbraco').run(function ($rootScope) {
        // Override the default 'onbeforeunload' handler to prevent unsaved changes popup
        $rootScope.$on('$locationChangeStart', function (event, next, current) {
            // You can conditionally handle the unsaved state if needed
            // For example, check if form is dirty and decide whether to show a warning
            // Here we simply override the default behavior
            window.onbeforeunload = null;
        });
    });
    function BrightEdgeController($scope, $http, $routeParams, notificationsService, angularHelper, localizationService, navigationService, overlayService) {

        // Initialize config model
        $scope.config = {
            status: '',
            accountId: '',
            apiEndpoint: '',
            canonicalHost: '',
            protocol: '',
            urlParameterWhiteList: 'ixf',
            homepage: '',
            bodyType: '',
            integrationStrategy: '',
            blockHtmlTag: ''
        };

        $scope.FetchConfig = function () {
            $http.get('/umbraco/backoffice/brightedge/getConfig')
                .then(function (response) {
                    $scope.config = response.data;
                })
                .catch(function (error) {
                    notificationsService.error("Error", "Failed to load config.");
                    console.error(error);
                });
        };

        // Function to save configuration settings
        $scope.SaveConfig = function () {
            $http.post('/umbraco/backoffice/brightedge/saveConfig', $scope.config)
                .then(function (response) {
                    notificationsService.success("Success", "Settings saved successfully.");
                    window.location.reload();
                })
                .catch(function (error) {
                    notificationsService.error("Failed", "Failed to save Settings. Server error.");
                    console.error(error);
                });
        };

        // Fetch initial config on controller load
        $scope.FetchConfig();
    }
})();
