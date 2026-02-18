<?php

namespace App\Controller;

use App\Entity\Category;
use App\Entity\Product;
use App\Entity\Coupon;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class SeedController extends AbstractController
{
    #[Route('/api/seed', name: 'app_seed')]
    public function seed(EntityManagerInterface $em): Response
    {
        // Simple seeding for demo
        $categories = ['Electronics', 'Fashion', 'Home & Living'];
        $createdCats = [];

        foreach ($categories as $name) {
            $category = new Category();
            $category->setName($name);
            $category->setSlug(strtolower(str_replace(' ', '-', $name)));
            $em->persist($category);
            $createdCats[] = $category;
        }

        $products = [
            ['Modern Watch', 'A sleek and modern time piece.', 199.99, 10, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 1],
            ['Premium Headphones', 'Noise cancelling studio quality.', 299.99, 5, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 0],
            ['Coffee Maker', 'Wake up to the perfect brew.', 89.99, 20, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500', 2],
        ];

        foreach ($products as $p) {
            $product = new Product();
            $product->setName($p[0]);
            $product->setDescription($p[1]);
            $product->setPrice($p[2]);
            $product->setStock($p[3]);
            $product->setImage($p[4]);
            $product->setCategory($createdCats[$p[5]]);
            $em->persist($product);
        }

        $coupon = new Coupon();
        $coupon->setCode('SAVE20');
        $coupon->setDiscountAmount('20.00');
        $coupon->setDiscountType('percentage');
        $em->persist($coupon);

        $em->flush();

        return new Response('Database seeded successfully! Redirecting to home...', 200, [
            'Refresh' => '2; url=/'
        ]);
    }
}
