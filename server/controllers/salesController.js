const Movement = require('../models/Movement');
const AppError = require('../utils/AppError');

const {
    getISTDate,
    startOfISTDate,
    DAY_MS
} = require('../utils/dateUtils');

exports.getSales = async (req, res, next) => {
    try {
        const filter = {
            owner: req.user._id,
            type: 'sale'
        };

        const { from, to } = req.query;

        if (from || to) {
            filter.createdAt = {};

            if (from) {
                filter.createdAt.$gte =
                    startOfISTDate(from);
            }

            if (to) {
                filter.createdAt.$lt = new Date(
                    startOfISTDate(to).getTime() + DAY_MS
                );
            }

            if (from && to && from > to) {
                throw new AppError(
                    'From date cannot be after To date'
                );
            }
        }

        const movements = await Movement.find(filter)
            .populate('product', 'name sku category')
            .sort({ createdAt: -1 })
            .lean();

        const sales = movements.map(movement => ({
            ...movement,
            dateIST: getISTDate(movement.createdAt),
            lineTotal: movement.taxable + movement.gst
        }));

        const totals = sales.reduce(
            (result, sale) => {
                result.quantity += sale.quantity;
                result.taxable += sale.taxable;
                result.gst += sale.gst;
                result.profit += sale.profit;
                result.lineTotal += sale.lineTotal;
                result.costRemoved += sale.costRemoved;

                return result;
            },
            {
                quantity: 0,
                taxable: 0,
                gst: 0,
                profit: 0,
                lineTotal: 0,
                costRemoved: 0
            }
        );

        res.status(200).json({
            success: true,
            count: sales.length,
            sales,
            totals
        });

    } catch (error) {
        next(error);
    }
};