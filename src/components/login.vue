<template>
    <div class="d-flex justify-content-center mt-5">
        <section class="p-5 border bg-light col-3">
            <div class="mb-4 d-flex justify-content-between align-items-center">
                <h2>Вход</h2>
            </div>

            <form class="rounded-3">
                <div class="mb-3">
                    <label>Логин</label>
                    <input type="text" class="form-control" placeholder="Логин">
                </div>
                <div class="mb-3">
                    <label>Пароль</label>
                    <input type="password" class="form-control" placeholder="Пароль">
                </div>
                <router-link to="/manage" class="btn btn-success">Войти</router-link>
            </form>
        </section>
    </div>
</template>