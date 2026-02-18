<?php

namespace App\Controller;

use App\Repository\OrderRepository;
use App\Repository\ProductRepository;
use App\Repository\CouponRepository;
use App\Entity\Order;
use App\Entity\OrderItem;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/orders', name: 'api_orders_')]
class OrderApiController extends AbstractController
{
    #[Route('', name: 'create', methods: ['POST'])]
    public function create(
        Request $request, 
        EntityManagerInterface $em, 
        ProductRepository $productRepository,
        CouponRepository $couponRepository
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        if (!isset($data['email']) || !isset($data['items'])) {
            return $this->json(['message' => 'Invalid data'], 400);
        }

        $order = new Order();
        $order->setCustomerEmail($data['email']);
        $total = 0;

        foreach ($data['items'] as $itemData) {
            $product = $productRepository->find($itemData['id']);
            if (!$product) continue;

            $quantity = $itemData['quantity'];
            if ($product->getStock() < $quantity) {
                return $this->json(['message' => "Not enough stock for {$product->getName()}"], 400);
            }

            $product->setStock($product->getStock() - $quantity);

            $orderItem = new OrderItem();
            $orderItem->setProduct($product);
            $orderItem->setQuantity($quantity);
            $orderItem->setPrice($product->getPrice());
            $order->addOrderItem($orderItem);

            $total += $product->getPrice() * $quantity;
        }

        // Coupon Logic (Simplistic)
        if (isset($data['couponCode'])) {
            $coupon = $couponRepository->findOneBy(['code' => $data['couponCode'], 'isActive' => true]);
            if ($coupon) {
                if ($coupon->getDiscountType() === 'fixed') {
                    $total -= $coupon->getDiscountAmount();
                } else {
                    $total -= ($total * ($coupon->getDiscountAmount() / 100));
                }
            }
        }

        $order->setTotalAmount(max(0, $total));
        $em->persist($order);
        $em->flush();

        return $this->json([
            'id' => $order->getId(),
            'status' => $order->getStatus(),
            'total' => $order->getTotalAmount(),
        ], 201);
    }
}
