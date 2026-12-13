<?php


use App\Http\Controllers\Admin\ClientController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\ContactSettingController;
use App\Http\Controllers\Admin\AboutSectionController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ManufacturingStepController;
use App\Http\Controllers\Admin\NewsController;
use App\Http\Controllers\Admin\PasswordController;
use App\Http\Controllers\Admin\ProductCategoryController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\QuoteRequestController;
use App\Http\Controllers\Admin\ResourceController;
use App\Http\Controllers\Admin\SliderController;
use App\Http\Controllers\Admin\SolutionController;
use App\Http\Controllers\Admin\TrustBadgeController;
use App\Http\Controllers\Admin\WhyChooseUsController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Web\ContactController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\QuoteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/contact', [ContactController::class, 'index'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
Route::get('/quote', [QuoteController::class, 'index'])->name('quote');
Route::post('/quote', [QuoteController::class, 'store'])->name('quote.store');

Route::prefix('admin')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [LoginController::class, 'create'])->name('login');
        Route::post('/login', [LoginController::class, 'store']);

        Route::get('/forgot-password', [ForgotPasswordController::class, 'create'])->name('password.request');
        Route::post('/forgot-password', [ForgotPasswordController::class, 'store'])->name('password.email');

        Route::get('/reset-password/{token}', [ResetPasswordController::class, 'create'])->name('password.reset');
        Route::post('/reset-password', [ResetPasswordController::class, 'store'])->name('password.update');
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
    });
});
