import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";
import DefaultLayout from "../layouts/DefaultLayout.vue";
import AuthLayout from "../layouts/AuthLayout.vue";
import Home from "../views/Home.vue";
import Products from "../views/Products.vue";
import ProductDetail from "../views/ProductDetail.vue";
import Cart from "../views/Cart.vue";
import Checkout from "../views/Checkout.vue";
import About from "../views/About.vue";
import Contact from "../views/Contact.vue";
import Profile from "../views/Profile.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import NotFound from "../views/NotFound.vue";
import Dashboard from "../views/admin/Dashboard.vue";
import AdminLayout from "../layouts/AdminLayout.vue";
import CategoryList from "../views/admin/categories/CategoryList.vue";
import ProductList from "../views/admin/products/ProductList.vue";
import OrderList from "../views/admin/orders/OrderList.vue";
import UserList from "../views/admin/users/UserList.vue";
import StockManagement from "../views/admin/inventory/StockManagement.vue";
import BannerManager from "../views/admin/banners/BannerManager.vue";
import SiteSettings from "../views/admin/settings/SiteSettings.vue";
import CategoryForm from "../views/admin/categories/CategoryForm.vue";
import ProductForm from "../views/admin/products/ProductForm.vue";
import UserDetail from "../views/admin/users/UserDetail.vue";
import OrderDetail from "../views/admin/orders/OrderDetail.vue";
import Info from "../components/Info.vue";

const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      {
        path: "",
        name: "home",
        component: Home,
      },
      {
        path: "products",
        name: "products",
        component: Products,
      },
      {
        path: "products/:id",
        name: "product-detail",
        component: ProductDetail,
        props: true,
      },
      {
        path: "cart",
        name: "cart",
        component: Cart,
      },
      {
        path: "checkout",
        name: "checkout",
        component: Checkout,
        meta: { requiresAuth: true },
      },
      {
        path: "about",
        name: "about",
        component: About,
      },
      {
        path: "info",
        name: "info",
        component: Info,
      },

      {
        path: "contact",
        name: "contact",
        component: Contact,
      },
      {
        path: "profile",
        name: "profile",
        component: Profile,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: "/admin",
    component: AdminLayout,
    meta: { requiresAdmin: true },
    children: [
      {
        path: "",
        name: "admin-dashboard",
        component: Dashboard,
      },
      {
        path: "category",
        name: "admin-category",
        component: CategoryList,
      },
      {
        path: "products",
        name: "admin-products",
        component: ProductList,
      },
      {
        path: "orders",
        name: "admin-orders",
        component: OrderList,
      },
      {
        path: "orders/:id",
        name: "admin-order-detail",
        component: OrderDetail,
        props: true,
      },
      {
        path: "users",
        name: "users",
        component: UserList,
      },
      {
        // Was 'usersdetail' with no :id param — didn't match the
        // /admin/users/${item.id} links in UserList.vue, and had no
        // way to receive which user to load.
        path: "users/:id",
        name: "admin-user-detail",
        component: UserDetail,
        props: true,
      },
      {
        path: "inventory",
        name: "inventory",
        component: StockManagement,
      },
      {
        path: "banner",
        name: "admin-banner",
        component: BannerManager,
      },
      {
        path: "settings",
        name: "settings",
        component: SiteSettings,
      },
      {
        path: "categories-form",
        component: CategoryForm,
      },
      {
        path: "products-form",
        component: ProductForm,
      },
    ],
  },
  {
    path: "/",
    component: AuthLayout,
    children: [
      {
        path: "login",
        name: "login",
        component: Login,
      },
      {
        path: "register",
        name: "register",
        component: Register,
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return {
      name: "login",
      query: { redirect: to.fullPath },
    };
  }

  if (to.meta.requiresAdmin) {
    if (!authStore.isAuthenticated) {
      return { name: "login", query: { redirect: to.fullPath } };
    }
    if (!authStore.isAdmin) {
      return { name: "home" }; // logged in, but not an admin
    }
  }

  return true;
});

export default router;
