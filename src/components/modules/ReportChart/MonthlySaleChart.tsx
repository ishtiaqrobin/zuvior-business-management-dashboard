"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"

const chartConfig = {
    totalSale: {
        label: "Monthly Sale",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig

export function MonthlySaleChart({
    data,
}: {
    data: { month: string; totalSale: number }[]
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Monthly Sale</CardTitle>
                <CardDescription>
                    Showing total sales for each month
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <AreaChart
                        accessibilityLayer
                        data={data}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Area
                            dataKey="totalSale"
                            type="natural"
                            fill="var(--color-totalSale)"
                            fillOpacity={0.4}
                            stroke="var(--color-totalSale)"
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
