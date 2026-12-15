const Product = require('../models/Product');
const Movement = require('../models/Movement');

const {
    lastSevenDaysIST
} = require('../utils/dateUtils');

exports.getStats = async (req, res, next) => {
    try {
        const owner = req.user._id;

        const { start, end } = lastSevenDaysIST();

        const [products, sales] = await Promise.all([
            Product.aggregate([
                {
                    $match: { owner }
                },
                {
                    $group: {
                        _id: null,

                        totalProducts: {
                            $sum: 1
                        },

                        totalUnits: {
                            $sum: '$quantity'
                        },

                        totalStockValue: {
                            $sum: '$stockValue'
                        },

                        lowStockProducts: {
                            $sum: {
                                $cond: [
                                    {
                                        $lt: [
                                            '$quantity',
                                            '$lowStockThreshold'
                                        ]
                                    },
                                    1,
                                    0
                                ]
                            }
                        }
                    }
                }
            ]),

            Movement.aggregate([
                {
                    $match: {
                        owner,
                        type: 'sale'
                    }
                },
                {
                    $group: {
                        _id: null,

                        totalProfit: {
                            $sum: '$profit'
                        },

                        unitsSoldLast7Days: {
                            $sum: {
                                $cond: [
                                    {
                                        $and: [
                                            {
                                                $gte: [
                                                    '$createdAt',
                                                    start
                                                ]
                                            },
                                            {
                                                $lt: [
                                                    '$createdAt',
                                                    end
                                                ]
                                            }
                                        ]
                                    },
                                    '$quantity',
                                    0
                                ]
                            }
                        }
                    }
                }
            ])
        ]);

        const p = products[0] || {};
        const s = sales[0] || {};

        res.status(200).json({
            success: true,

            stats: {
                totalProducts: p.totalProducts || 0,
                totalUnits: p.totalUnits || 0,
                totalStockValue: p.totalStockValue || 0,
                totalProfit: s.totalProfit || 0,
                lowStockProducts: p.lowStockProducts || 0,
                unitsSoldLast7Days:
                    s.unitsSoldLast7Days || 0
            }
        });

    } catch (error) {
        next(error);
    }
};