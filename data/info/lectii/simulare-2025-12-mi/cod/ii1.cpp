#include <iostream>
using namespace std;

int main()
{
    int x, y, z;
    cin >> x >> y;
    while (y > 0)
    {
        while (x >= y)
        {
            x = x - y;
        }
        z = x;
        x = 2 * y;
        y = 2 * z;
    }
    cout << x;
    return 0;
}
