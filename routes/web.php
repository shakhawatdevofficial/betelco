<?php


use App\Http\Controllers\Admin\ClientController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\ContactSettingController;
use App\Http\Controllers\Admin\AboutSectionController;
use App\Http\Controllers\Admin\CareerController as AdminCareerController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FounderMessageController;
use App\Http\Controllers\Admin\ManufacturingStepController;
use App\Http\Controllers\Admin\NavItemController;
use App\Http\Controllers\Admin\NewsController;
use App\Http\Controllers\Admin\NotificationController;
use App\Http\Controllers\Admin\PageController as AdminPageController;
use App\Http\Controllers\Admin\PasswordController;
use App\Http\Controllers\Admin\PhotoGalleryController as AdminPhotoGalleryController;
use App\Http\Controllers\Admin\ProductCategoryController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\QuoteRequestController;
use App\Http\Controllers\Admin\ResourceController;
use App\Http\Controllers\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Admin\EmailSettingController;
use App\Http\Controllers\Admin\VideoController;
use App\Http\Controllers\Admin\SiteSettingController;
use App\Http\Controllers\Admin\SliderController;
use App\Http\Controllers\Admin\SocialLinkController;
use App\Http\Controllers\Admin\SolutionController;
use App\Http\Controllers\Admin\TrustBadgeController;
use App\Http\Controllers\Admin\WhyChooseUsController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Web\CareerController;
use App\Http\Controllers\Web\ContactController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\PageController;
use App\Http\Controllers\Web\PhotoGalleryController;
use App\Http\Controllers\Web\ProductController as WebProductController;
use App\Http\Controllers\Web\ProjectController as WebProjectController;
use App\Http\Controllers\Web\QuoteController;
use App\Http\Controllers\Web\ServiceController as WebServiceController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/contact', [ContactController::class, 'index'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:10,1')->name('contact.store');
Route::get('/quote', [QuoteController::class, 'index'])->name('quote');
Route::post('/quote', [QuoteController::class, 'store'])->middleware('throttle:10,1')->name('quote.store');
Route::get('/careers', [CareerController::class, 'index'])->name('careers');
Route::get('/photo-gallery', [PhotoGalleryController::class, 'index'])->name('photo-gallery');
Route::get('/products', [WebProductController::class, 'index'])->name('products.index');
Route::get('/products/{slug}', [WebProductController::class, 'show'])->name('products.show');
Route::get('/projects/{slug}', [WebProjectController::class, 'show'])->name('projects.show');
Route::get('/clientele', function () {
    return \Inertia\Inertia::render('Public/Clientele', [
        'clients' => \App\Models\Client::where('is_active', true)->orderBy('sort_order')->get(),
    ]);
})->name('clientele.index');
Route::get('/services', [WebServiceController::class, 'index'])->name('services.index');
Route::get('/services/{slug}', [WebServiceController::class, 'show'])->name('services.show');
Route::get('/page/{slug}', [PageController::class, 'show'])->name('page.show');

Route::prefix('admin')->group(function () {
    Route::get('/', fn () => redirect()->route('admin.dashboard'));

    Route::middleware('guest')->group(function () {
        Route::get('/login', [LoginController::class, 'create'])->name('login');
        Route::post('/login', [LoginController::class, 'store'])->middleware('throttle:5,1');

        Route::get('/forgot-password', [ForgotPasswordController::class, 'create'])->name('password.request');
        Route::post('/forgot-password', [ForgotPasswordController::class, 'store'])->middleware('throttle:5,1')->name('password.email');

        Route::get('/reset-password/{token}', [ResetPasswordController::class, 'create'])->name('password.reset');
        Route::post('/reset-password', [ResetPasswordController::class, 'store'])->middleware('throttle:5,1')->name('password.update');
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');

        Route::get('/profile', [ProfileController::class, 'edit'])->name('admin.profile.edit');
        Route::post('/profile', [ProfileController::class, 'update'])->name('admin.profile.update');

        Route::get('/change-password', [PasswordController::class, 'edit'])->name('admin.password.edit');
        Route::post('/change-password', [PasswordController::class, 'update'])->name('admin.password.update');

        Route::get('/sliders', [SliderController::class, 'index'])->name('admin.sliders.index');
        Route::post('/sliders', [SliderController::class, 'store'])->name('admin.sliders.store');
        Route::post('/sliders/{slider}', [SliderController::class, 'update'])->name('admin.sliders.update');
        Route::delete('/sliders/{slider}', [SliderController::class, 'destroy'])->name('admin.sliders.destroy');

        Route::get('/trust-badges', [TrustBadgeController::class, 'index'])->name('admin.trust-badges.index');
        Route::post('/trust-badges', [TrustBadgeController::class, 'store'])->name('admin.trust-badges.store');
        Route::post('/trust-badges/{trustBadge}', [TrustBadgeController::class, 'update'])->name('admin.trust-badges.update');
        Route::delete('/trust-badges/{trustBadge}', [TrustBadgeController::class, 'destroy'])->name('admin.trust-badges.destroy');

        Route::get('/about', [AboutSectionController::class, 'edit'])->name('admin.about.edit');
        Route::post('/about', [AboutSectionController::class, 'update'])->name('admin.about.update');

        Route::get('/founder-message', [FounderMessageController::class, 'edit'])->name('admin.founder.edit');
        Route::post('/founder-message', [FounderMessageController::class, 'update'])->name('admin.founder.update');

        Route::get('/categories', [ProductCategoryController::class, 'index'])->name('admin.categories.index');
        Route::post('/categories', [ProductCategoryController::class, 'store'])->name('admin.categories.store');
        Route::post('/categories/{category}', [ProductCategoryController::class, 'update'])->name('admin.categories.update');
        Route::delete('/categories/{category}', [ProductCategoryController::class, 'destroy'])->name('admin.categories.destroy');

        Route::get('/products', [ProductController::class, 'index'])->name('admin.products.index');
        Route::post('/products', [ProductController::class, 'store'])->name('admin.products.store');
        Route::post('/products/{product}', [ProductController::class, 'update'])->name('admin.products.update');
        Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('admin.products.destroy');

        Route::get('/solutions', [SolutionController::class, 'index'])->name('admin.solutions.index');
        Route::post('/solutions', [SolutionController::class, 'store'])->name('admin.solutions.store');
        Route::post('/solutions/{solution}', [SolutionController::class, 'update'])->name('admin.solutions.update');
        Route::delete('/solutions/{solution}', [SolutionController::class, 'destroy'])->name('admin.solutions.destroy');

        Route::get('/manufacturing-process', [ManufacturingStepController::class, 'index'])->name('admin.manufacturing.index');
        Route::post('/manufacturing-process', [ManufacturingStepController::class, 'store'])->name('admin.manufacturing.store');
        Route::post('/manufacturing-process/{manufacturingStep}', [ManufacturingStepController::class, 'update'])->name('admin.manufacturing.update');
        Route::delete('/manufacturing-process/{manufacturingStep}', [ManufacturingStepController::class, 'destroy'])->name('admin.manufacturing.destroy');

        Route::get('/projects', [ProjectController::class, 'index'])->name('admin.projects.index');
        Route::post('/projects', [ProjectController::class, 'store'])->name('admin.projects.store');
        Route::post('/projects/{project}', [ProjectController::class, 'update'])->name('admin.projects.update');
        Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('admin.projects.destroy');

        Route::get('/why-choose-us', [WhyChooseUsController::class, 'index'])->name('admin.why-choose-us.index');
        Route::post('/why-choose-us', [WhyChooseUsController::class, 'store'])->name('admin.why-choose-us.store');
        Route::post('/why-choose-us/{whyChooseUs}', [WhyChooseUsController::class, 'update'])->name('admin.why-choose-us.update');
        Route::delete('/why-choose-us/{whyChooseUs}', [WhyChooseUsController::class, 'destroy'])->name('admin.why-choose-us.destroy');

        Route::get('/clients', [ClientController::class, 'index'])->name('admin.clients.index');
        Route::post('/clients', [ClientController::class, 'store'])->name('admin.clients.store');
        Route::post('/clients/{client}', [ClientController::class, 'update'])->name('admin.clients.update');
        Route::delete('/clients/{client}', [ClientController::class, 'destroy'])->name('admin.clients.destroy');

        Route::get('/news', [NewsController::class, 'index'])->name('admin.news.index');
        Route::post('/news', [NewsController::class, 'store'])->name('admin.news.store');
        Route::post('/news/{news}', [NewsController::class, 'update'])->name('admin.news.update');
        Route::delete('/news/{news}', [NewsController::class, 'destroy'])->name('admin.news.destroy');

        Route::get('/resources', [ResourceController::class, 'index'])->name('admin.resources.index');
        Route::post('/resources', [ResourceController::class, 'store'])->name('admin.resources.store');
        Route::post('/resources/{resource}', [ResourceController::class, 'update'])->name('admin.resources.update');
        Route::delete('/resources/{resource}', [ResourceController::class, 'destroy'])->name('admin.resources.destroy');

        Route::get('/about', [AboutSectionController::class, 'edit'])->name('admin.about.edit');
        Route::post('/about', [AboutSectionController::class, 'update'])->name('admin.about.update');

        Route::get('/founder-message', [FounderMessageController::class, 'edit'])->name('admin.founder.edit');
        Route::post('/founder-message', [FounderMessageController::class, 'update'])->name('admin.founder.update');

        Route::get('/categories', [ProductCategoryController::class, 'index'])->name('admin.categories.index');
        Route::post('/categories', [ProductCategoryController::class, 'store'])->name('admin.categories.store');
        Route::post('/categories/{category}', [ProductCategoryController::class, 'update'])->name('admin.categories.update');
        Route::delete('/categories/{category}', [ProductCategoryController::class, 'destroy'])->name('admin.categories.destroy');

        Route::get('/products', [ProductController::class, 'index'])->name('admin.products.index');
        Route::post('/products', [ProductController::class, 'store'])->name('admin.products.store');
        Route::post('/products/{product}', [ProductController::class, 'update'])->name('admin.products.update');
        Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('admin.products.destroy');

        Route::get('/solutions', [SolutionController::class, 'index'])->name('admin.solutions.index');
        Route::post('/solutions', [SolutionController::class, 'store'])->name('admin.solutions.store');
        Route::post('/solutions/{solution}', [SolutionController::class, 'update'])->name('admin.solutions.update');
        Route::delete('/solutions/{solution}', [SolutionController::class, 'destroy'])->name('admin.solutions.destroy');

        Route::get('/manufacturing-process', [ManufacturingStepController::class, 'index'])->name('admin.manufacturing.index');
        Route::post('/manufacturing-process', [ManufacturingStepController::class, 'store'])->name('admin.manufacturing.store');
        Route::post('/manufacturing-process/{manufacturingStep}', [ManufacturingStepController::class, 'update'])->name('admin.manufacturing.update');
        Route::delete('/manufacturing-process/{manufacturingStep}', [ManufacturingStepController::class, 'destroy'])->name('admin.manufacturing.destroy');

        Route::get('/projects', [ProjectController::class, 'index'])->name('admin.projects.index');
        Route::post('/projects', [ProjectController::class, 'store'])->name('admin.projects.store');
        Route::post('/projects/{project}', [ProjectController::class, 'update'])->name('admin.projects.update');
        Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('admin.projects.destroy');

        Route::get('/why-choose-us', [WhyChooseUsController::class, 'index'])->name('admin.why-choose-us.index');
        Route::post('/why-choose-us', [WhyChooseUsController::class, 'store'])->name('admin.why-choose-us.store');
        Route::post('/why-choose-us/{whyChooseUs}', [WhyChooseUsController::class, 'update'])->name('admin.why-choose-us.update');
        Route::delete('/why-choose-us/{whyChooseUs}', [WhyChooseUsController::class, 'destroy'])->name('admin.why-choose-us.destroy');

        Route::get('/clients', [ClientController::class, 'index'])->name('admin.clients.index');
        Route::post('/clients', [ClientController::class, 'store'])->name('admin.clients.store');
        Route::post('/clients/{client}', [ClientController::class, 'update'])->name('admin.clients.update');
        Route::delete('/clients/{client}', [ClientController::class, 'destroy'])->name('admin.clients.destroy');

        Route::get('/news', [NewsController::class, 'index'])->name('admin.news.index');
        Route::post('/news', [NewsController::class, 'store'])->name('admin.news.store');
        Route::post('/news/{news}', [NewsController::class, 'update'])->name('admin.news.update');
        Route::delete('/news/{news}', [NewsController::class, 'destroy'])->name('admin.news.destroy');

        Route::get('/resources', [ResourceController::class, 'index'])->name('admin.resources.index');
        Route::post('/resources', [ResourceController::class, 'store'])->name('admin.resources.store');
        Route::post('/resources/{resource}', [ResourceController::class, 'update'])->name('admin.resources.update');
        Route::delete('/resources/{resource}', [ResourceController::class, 'destroy'])->name('admin.resources.destroy');

        Route::get('/contact-settings', [ContactSettingController::class, 'edit'])->name('admin.contact-settings.edit');
        Route::post('/contact-settings', [ContactSettingController::class, 'update'])->name('admin.contact-settings.update');

        Route::get('/messages', [ContactMessageController::class, 'index'])->name('admin.messages.index');
        Route::post('/messages/{message}/read', [ContactMessageController::class, 'markAsRead'])->name('admin.messages.read');
        Route::delete('/messages/{message}', [ContactMessageController::class, 'destroy'])->name('admin.messages.destroy');

        Route::get('/quotes', [QuoteRequestController::class, 'index'])->name('admin.quotes.index');
        Route::post('/quotes/{quote}/status', [QuoteRequestController::class, 'updateStatus'])->name('admin.quotes.status');
        Route::delete('/quotes/{quote}', [QuoteRequestController::class, 'destroy'])->name('admin.quotes.destroy');

        Route::get('/nav-items', [NavItemController::class, 'index'])->name('admin.nav-items.index');
        Route::post('/nav-items', [NavItemController::class, 'store'])->name('admin.nav-items.store');
        Route::post('/nav-items/{navItem}', [NavItemController::class, 'update'])->name('admin.nav-items.update');
        Route::delete('/nav-items/{navItem}', [NavItemController::class, 'destroy'])->name('admin.nav-items.destroy');

        Route::get('/careers', [AdminCareerController::class, 'index'])->name('admin.careers.index');
        Route::post('/careers', [AdminCareerController::class, 'store'])->name('admin.careers.store');
        Route::post('/careers/{career}', [AdminCareerController::class, 'update'])->name('admin.careers.update');
        Route::delete('/careers/{career}', [AdminCareerController::class, 'destroy'])->name('admin.careers.destroy');

        Route::get('/photo-gallery', [AdminPhotoGalleryController::class, 'index'])->name('admin.photo-gallery.index');
        Route::post('/photo-gallery', [AdminPhotoGalleryController::class, 'store'])->name('admin.photo-gallery.store');
        Route::post('/photo-gallery/categories', [AdminPhotoGalleryController::class, 'storeCategory'])->name('admin.photo-gallery.categories.store');
        Route::post('/photo-gallery/categories/{galleryCategory}', [AdminPhotoGalleryController::class, 'updateCategory'])->name('admin.photo-gallery.categories.update');
        Route::delete('/photo-gallery/categories/{galleryCategory}', [AdminPhotoGalleryController::class, 'destroyCategory'])->name('admin.photo-gallery.categories.destroy');
        Route::post('/photo-gallery/{photoGallery}', [AdminPhotoGalleryController::class, 'update'])->name('admin.photo-gallery.update');
        Route::delete('/photo-gallery/{photoGallery}', [AdminPhotoGalleryController::class, 'destroy'])->name('admin.photo-gallery.destroy');

        Route::get('/pages', [AdminPageController::class, 'index'])->name('admin.pages.index');
        Route::post('/pages', [AdminPageController::class, 'store'])->name('admin.pages.store');
        Route::post('/pages/{page}', [AdminPageController::class, 'update'])->name('admin.pages.update');
        Route::delete('/pages/{page}', [AdminPageController::class, 'destroy'])->name('admin.pages.destroy');

        Route::get('/settings', [SiteSettingController::class, 'edit'])->name('admin.settings.edit');
        Route::post('/settings', [SiteSettingController::class, 'update'])->name('admin.settings.update');
        Route::get('/videos', [VideoController::class, 'index'])->name('admin.videos.index');
        Route::post('/videos', [VideoController::class, 'store'])->name('admin.videos.store');
        Route::post('/videos/{video}', [VideoController::class, 'update'])->name('admin.videos.update');
        Route::delete('/videos/{video}', [VideoController::class, 'destroy'])->name('admin.videos.destroy');
        Route::get('/email-settings', [EmailSettingController::class, 'edit'])->name('admin.email-settings.edit');
        Route::post('/email-settings', [EmailSettingController::class, 'update'])->name('admin.email-settings.update');

        Route::get('/notifications', [NotificationController::class, 'index'])->name('admin.notifications.index');
        Route::post('/notifications/mark-all-read', [NotificationController::class, 'markAllRead'])->name('admin.notifications.mark-all-read');
        Route::delete('/notifications/delete-all', [NotificationController::class, 'destroyAll'])->name('admin.notifications.delete-all');
        Route::post('/notifications/{notification}/read', [NotificationController::class, 'readAndRedirect'])->name('admin.notifications.read');
        Route::delete('/notifications/{notification}', [NotificationController::class, 'destroy'])->name('admin.notifications.destroy');

        Route::get('/services', [AdminServiceController::class, 'index'])->name('admin.services.index');
        Route::post('/services', [AdminServiceController::class, 'store'])->name('admin.services.store');
        Route::post('/services/{service}', [AdminServiceController::class, 'update'])->name('admin.services.update');
        Route::delete('/services/{service}', [AdminServiceController::class, 'destroy'])->name('admin.services.destroy');

        Route::get('/social-links', [SocialLinkController::class, 'index'])->name('admin.social-links.index');
        Route::post('/social-links', [SocialLinkController::class, 'store'])->name('admin.social-links.store');
        Route::post('/social-links/{socialLink}', [SocialLinkController::class, 'update'])->name('admin.social-links.update');
        Route::delete('/social-links/{socialLink}', [SocialLinkController::class, 'destroy'])->name('admin.social-links.destroy');
    });
});
